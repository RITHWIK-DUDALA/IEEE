'use client';

import { useState, useEffect } from 'react';
import PulseHeart from './PulseHeart';

export default function EventLikeButton({ eventId, initialCount = 1204 }: { eventId: string, initialCount?: number }) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(initialCount);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const hasLiked = localStorage.getItem(`liked_event_${eventId}`);
    if (hasLiked) {
      setLiked(true);
      setCount(initialCount + 1);
    }
  }, [eventId, initialCount]);

  const handleChange = (newLiked: boolean, newCount: number) => {
    if (newLiked) {
      localStorage.setItem(`liked_event_${eventId}`, 'true');
      setLiked(true);
      setCount(newCount);
    } else {
      localStorage.removeItem(`liked_event_${eventId}`);
      setLiked(false);
      setCount(newCount);
    }
  };

  if (!mounted) {
    return <div style={{ height: 40, width: 40 }} />; // placeholder to avoid layout shift
  }

  return (
    <PulseHeart
      count={count}
      liked={liked}
      onChange={handleChange}
      showCount
      icon="heart"
      idleOutline
      size={24}
      corner={16}
      likedColor="#ff4d6d"
      idleColor="#8b8b93"
      pillColor="#232326"
      textColor="#f5f5f5"
      duration={560}
      dotSize={0.3}
      overshoot={1.7}
      beat={3}
      rollDuration={350}
    />
  );
}
