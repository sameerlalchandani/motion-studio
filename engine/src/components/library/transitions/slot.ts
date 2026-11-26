/**
 * Shared contract for library transitions: every transition takes `at` + `durFrames`, and the two
 * scenes either as `from` / `to` props (a node, or a render prop receiving transition progress 0..1)
 * or as exactly two children (outgoing first). Before `at` only `from` renders; after the end only `to`.
 */
import React from "react";
import type { Ease } from "../../../lib/motion";

/** A scene: a node, or a render prop that receives the transition progress (0..1). */
export type Slot = React.ReactNode | ((p: number) => React.ReactNode);

export type TransitionProps = {
  /** first frame of the transition */
  at: number;
  /** transition length in frames */
  durFrames: number;
  /** outgoing scene (or first child) */
  from?: Slot;
  /** incoming scene (or second child) */
  to?: Slot;
  /** alternative to from/to: [outgoing, incoming] */
  children?: React.ReactNode;
  ease?: Ease;
};

export const renderSlot = (s: Slot | undefined, p: number): React.ReactNode =>
  typeof s === "function" ? (s as (p: number) => React.ReactNode)(p) : (s ?? null);

/** Resolve from/to from props or two children. */
export const resolveSlots = (props: Pick<TransitionProps, "from" | "to" | "children">): { from: Slot | undefined; to: Slot | undefined } => {
  if (props.from !== undefined || props.to !== undefined) return { from: props.from, to: props.to };
  const kids = React.Children.toArray(props.children);
  return { from: kids[0], to: kids[1] };
};
