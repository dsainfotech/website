import { useRef } from 'react';

interface CounterNumberProps {
  value: number;
  suffix?: string;
}

export function CounterNumber({ value, suffix = '' }: CounterNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
