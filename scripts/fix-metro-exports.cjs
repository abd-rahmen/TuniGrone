#!/usr/bin/env node
/**
 * Fixes Node.js ERR_PACKAGE_PATH_NOT_EXPORTED on EAS Build & local Metro bundlers
 * when @expo/cli or @expo/metro-config imports './src/...' subpaths (e.g.
 * 'metro/src/lib/TerminalReporter' or 'metro-config/src/defaults') from
 * metro >= 0.81+ where package.json "exports" only defines "./private/*".
 */
const fs = require('fs');
const path = require('path');

function findIndexDirs(baseDir, currentRel = '') {
  const results = [];
  const fullDir = path.join(baseDir, currentRel);
  if (!fs.existsSync(fullDir)) return results;

  let entries = [];
  try {
    entries = fs.readdirSync(fullDir, { withFileTypes: true });
  } catch {
    return results;
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const relSub = currentRel ? `${currentRel}/${entry.name}` : entry.name;
    const indexCandidate = path.join(baseDir, relSub, 'index.js');
    if (fs.existsSync(indexCandidate)) {
      results.push(relSub);
    }
    results.push(...findIndexDirs(baseDir, relSub));
  }
  return results;
}

function patchMetroPackageJson(pkgDir) {
  const pkgJsonPath = path.join(pkgDir, 'package.json');
  if (!fs.existsSync(pkgJsonPath)) return;
  try {
    const raw = fs.readFileSync(pkgJsonPath, 'utf8');
    const pkg = JSON.parse(raw);
    if (!pkg.name || pkg.name.startsWith('@')) return;
    if (pkg.name !== 'metro' && !pkg.name.startsWith('metro-')) return;
    if (!pkg.exports || typeof pkg.exports !== 'object') return;

    const mainEntry = pkg.exports['.'] || pkg.main || './src/index.js';
    const newExports = {
      '.': mainEntry.startsWith('.') ? mainEntry : `./${mainEntry}`,
      './package.json': './package.json',
    };

    // Map any subdirectory under src/ that has an index.js
    const srcDir = path.join(pkgDir, 'src');
    const indexDirs = findIndexDirs(srcDir);
    for (const relDir of indexDirs) {
      newExports[`./src/${relDir}`] = `./src/${relDir}/index.js`;
      newExports[`./private/${relDir}`] = `./src/${relDir}/index.js`;
    }

    // Preserve any existing custom exports before wildcards
    for (const [k, v] of Object.entries(pkg.exports)) {
      if (!k.includes('*') && !(k in newExports)) {
        newExports[k] = v;
      }
    }

    // Add wildcard mappings (.js before extensionless)
    newExports['./private/*.js'] = './src/*.js';
    newExports['./private/*'] = './src/*.js';
    newExports['./src/*.js'] = './src/*.js';
    newExports['./src/*'] = './src/*.js';
    newExports['./*.js'] = './*.js';
    newExports['./*'] = './*.js';

    pkg.exports = newExports;
    fs.writeFileSync(pkgJsonPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
    console.log(`[fix-metro-exports] Patched exports in ${pkgJsonPath}`);
  } catch (err) {
    console.warn(`[fix-metro-exports] Skipped ${pkgJsonPath}: ${err.message}`);
  }
}

function scanNodeModules(dir, depth = 0) {
  if (depth > 3 || !fs.existsSync(dir)) return;
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(dir, entry.name);

    if (entry.name === 'metro' || entry.name.startsWith('metro-')) {
      patchMetroPackageJson(fullPath);
    }

    if (entry.name.startsWith('@')) {
      scanNodeModules(fullPath, depth + 1);
    } else {
      const nestedNm = path.join(fullPath, 'node_modules');
      if (fs.existsSync(nestedNm)) {
        scanNodeModules(nestedNm, depth + 1);
      }
    }
  }
}

const rootNodeModules = path.resolve(__dirname, '..', 'node_modules');
scanNodeModules(rootNodeModules);
