'use dom';

import React from 'react';
import App from '../App';
import '../index.css';

export interface TuniGronDomProps {
  dom?: {
    scrollEnabled?: boolean;
    bounces?: boolean;
    overScrollMode?: 'always' | 'content' | 'never';
    style?: Record<string, unknown>;
  };
}

/**
 * Expo SDK 58 DOM Component wrapper ('use dom').
 * Mounts the exact TuniGrön React + SVG + Tailwind + Web Audio application
 * inside Expo Go's native DOM runtime without altering any game components.
 */
export default function TuniGronDom(_props: TuniGronDomProps) {
  return <App />;
}
