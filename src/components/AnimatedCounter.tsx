import CountUp from "@/components/reactbits/CountUp";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

const AnimatedCounter = ({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 1.1,
  className = "",
}: AnimatedCounterProps) => {
  return (
    <CountUp
      to={value}
      from={0}
      prefix={prefix}
      suffix={suffix}
      decimals={decimals}
      duration={duration}
      separator=","
      className={className}
    />
  );
};

export default AnimatedCounter;
