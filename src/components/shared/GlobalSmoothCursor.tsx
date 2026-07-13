'use client';

import React from 'react';
import { SmoothCursor } from '@/registry/magicui/smooth-cursor';

/**
 * GlobalSmoothCursor — Dedicated client wrapper for the Magic UI SmoothCursor.
 *
 * Renders the physics-based smooth cursor globally across the application on
 * desktop/laptop pointer devices (`any-hover: hover` and `any-pointer: fine`).
 * Automatically disabled on touch/tablet devices and during server-side rendering
 * to prevent hydration mismatches.
 */
export function GlobalSmoothCursor() {
  return <SmoothCursor />;
}
