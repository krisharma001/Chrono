/** Gesture and accessibility layer for an editable timeline card. */

import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, View, type GestureResponderEvent } from 'react-native';

import { haptic } from '@/design/haptics/haptics';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { radius, space } from '@/design/tokens';
import type { TimelineItem } from '@/types/timeline';
import { HOUR_HEIGHT, SNAP_MINUTES, type TimelineZoom } from '@/types/timeline';
import { formatMinuteOfDay } from '@/utils/dates/dates';
import { formatDuration } from '@/utils/duration/duration';
import type { PlanningWindow } from '../buildTimeline';
import {
  pixelDeltaToMinutes,
  proposeTimelineChange,
  type TimelineManipulationMode,
  type TimelineProposal,
} from '../timelineManipulation';
import { TaskCard, type TaskCardState } from './TaskCard';

type Manipulation = {
  mode: TimelineManipulationMode;
  initialPageY: number;
  proposal: TimelineProposal;
};

export type ManipulableTimelineItemProps = {
  item: TimelineItem;
  items: TimelineItem[];
  state: TaskCardState;
  conflicted: boolean;
  relativeMinutes?: number;
  use24HourTime: boolean;
  height: number;
  top: number;
  left: number;
  zoom: TimelineZoom;
  window: PlanningWindow;
  onPress: () => void;
  onToggleComplete: () => void;
  onStartFocus: () => void;
  onPreviewChange: (conflictingIds: string[] | null) => void;
  onInteractionChange: (active: boolean) => void;
  onCommit: (item: TimelineItem, proposal: TimelineProposal) => void;
};

function pageY(event: GestureResponderEvent): number {
  return event.nativeEvent.pageY;
}

export function ManipulableTimelineItem({
  item,
  items,
  state,
  conflicted,
  relativeMinutes,
  use24HourTime,
  height,
  top,
  left,
  zoom,
  window,
  onPress,
  onToggleComplete,
  onStartFocus,
  onPreviewChange,
  onInteractionChange,
  onCommit,
}: ManipulableTimelineItemProps) {
  const { color } = useTheme();
  const touchStartY = useRef(0);
  const manipulationRef = useRef<Manipulation | null>(null);
  const [manipulation, setManipulation] = useState<Manipulation | null>(null);

  const publish = (next: Manipulation | null) => {
    manipulationRef.current = next;
    setManipulation(next);
    onPreviewChange(next?.proposal.conflictingItemIds ?? null);
  };

  const begin = (mode: TimelineManipulationMode, initialPageY: number) => {
    if (item.readOnly) return;
    publish({
      mode,
      initialPageY,
      proposal: proposeTimelineChange(item, items, mode, 0, window),
    });
    onInteractionChange(true);
  };

  const update = (event: GestureResponderEvent) => {
    const current = manipulationRef.current;
    if (!current) return;
    const deltaMinutes = pixelDeltaToMinutes(
      pageY(event) - current.initialPageY,
      HOUR_HEIGHT[zoom],
    );
    publish({
      ...current,
      proposal: proposeTimelineChange(item, items, current.mode, deltaMinutes, window),
    });
  };

  const finish = () => {
    const current = manipulationRef.current;
    if (!current) return;
    publish(null);
    onInteractionChange(false);

    const changed =
      current.proposal.startMinute !== item.startMinute ||
      current.proposal.durationMinutes !== item.durationMinutes;
    if (!changed) return;

    haptic(current.proposal.conflictingItemIds.length > 0 ? 'conflict' : 'dragRelease');
    onCommit(item, current.proposal);
  };

  const cancel = () => {
    if (!manipulationRef.current) return;
    publish(null);
    onInteractionChange(false);
  };

  const applyAccessibleChange = (mode: TimelineManipulationMode, deltaMinutes: number) => {
    const proposal = proposeTimelineChange(item, items, mode, deltaMinutes, window);
    const changed =
      proposal.startMinute !== item.startMinute ||
      proposal.durationMinutes !== item.durationMinutes;
    if (changed) onCommit(item, proposal);
  };

  const proposal = manipulation?.proposal;
  const renderedTop = proposal
    ? top + ((proposal.startMinute - item.startMinute) / 60) * HOUR_HEIGHT[zoom]
    : top;
  const renderedHeight = proposal
    ? Math.max(56, (proposal.durationMinutes / 60) * HOUR_HEIGHT[zoom] - 4)
    : height;
  const previewConflicted = Boolean(proposal?.conflictingItemIds.length);

  return (
    <View
      style={[styles.positioned, { top: renderedTop, left, zIndex: manipulation ? 20 : 2 }]}
      onTouchStart={(event) => {
        touchStartY.current = pageY(event);
      }}
      onMoveShouldSetResponderCapture={() => manipulationRef.current?.mode === 'move'}
      onResponderMove={update}
      onResponderRelease={finish}
      onResponderTerminate={cancel}
    >
      <TaskCard
        item={item}
        state={state}
        conflicted={previewConflicted || conflicted}
        relativeMinutes={relativeMinutes}
        use24HourTime={use24HourTime}
        height={renderedHeight}
        manipulating={Boolean(manipulation)}
        onPress={onPress}
        onToggleComplete={onToggleComplete}
        onLongPress={() => begin('move', touchStartY.current)}
        onStartFocus={onStartFocus}
        onMoveEarlier={() => applyAccessibleChange('move', -SNAP_MINUTES)}
        onMoveLater={() => applyAccessibleChange('move', SNAP_MINUTES)}
        onShorten={() => applyAccessibleChange('resize', -SNAP_MINUTES)}
        onLengthen={() => applyAccessibleChange('resize', SNAP_MINUTES)}
      />

      <Pressable
        accessibilityRole="adjustable"
        accessibilityLabel={`Duration, ${formatDuration(proposal?.durationMinutes ?? item.durationMinutes)}`}
        accessibilityHint="Swipe up or down to adjust by five minutes"
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(event) =>
          applyAccessibleChange(
            'resize',
            event.nativeEvent.actionName === 'increment' ? SNAP_MINUTES : -SNAP_MINUTES,
          )
        }
        onStartShouldSetResponder={() => true}
        onResponderGrant={(event) => begin('resize', pageY(event))}
        onResponderMove={update}
        onResponderRelease={finish}
        onResponderTerminate={cancel}
        style={styles.resizeTouchTarget}
      >
        <View style={[styles.resizeHandle, { backgroundColor: color.border.strong }]} />
      </Pressable>

      {proposal ? (
        <View
          pointerEvents="none"
          style={[
            styles.preview,
            {
              backgroundColor: color.surface.elevated,
              borderColor: previewConflicted ? color.status.conflict : color.border.strong,
            },
          ]}
        >
          <Text role="caption" color={previewConflicted ? color.status.conflict : color.text.primary}>
            {formatMinuteOfDay(proposal.startMinute, use24HourTime)} ·{' '}
            {formatDuration(proposal.durationMinutes)}
            {previewConflicted ? ` · ${proposal.conflictingItemIds.length} conflict` : ''}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  positioned: {
    position: 'absolute',
    right: 0,
  },
  resizeTouchTarget: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: -12,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resizeHandle: {
    width: 36,
    height: 4,
    borderRadius: radius.full,
  },
  preview: {
    position: 'absolute',
    top: -30,
    left: space.xs,
    paddingHorizontal: space.xs,
    paddingVertical: 4,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
  },
});