import { LineChart } from 'react-native-gifted-charts';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

interface RecoveryTrendProps {
  data?: number[] | null;
  color?: string;
  width?: number;
  height?: number;
}

export function RecoveryTrend({
  data,
  color = '#00D9FF',
  width = 48,
  height = 32,
}: RecoveryTrendProps) {
  const { color: chartPrimaryColor } = useResolveClassNames('text-primary-v2');

  const chartColor = chartPrimaryColor?.toString() ?? color;

  const chartData = (data ?? []).filter(Number.isFinite);
  const isEmptyChart =
    !chartData.length || chartData.every(value => value === 0);

  if (isEmptyChart) {
    return (
      <View style={{ width, height }} className="items-end justify-center">
        <View
          // eslint-disable-next-line react-native/no-inline-styles
          style={{
            width: '100%',
            height: 4,
            backgroundColor: chartColor,
            opacity: 0.3,
            borderRadius: 2,
          }}
        />
      </View>
    );
  }

  const minValue = Math.min(...chartData);
  const maxValue = Math.max(...chartData);
  const valueRange = Math.max(maxValue - minValue, 2);
  const scalePadding = Math.max(valueRange * 0.2, 1);

  return (
    <View style={{ width, height }}>
      <LineChart
        data={chartData.map(value => ({ value }))}
        width={width}
        height={height}
        color={chartColor}
        thickness={2.5}
        areaChart
        curved
        hideRules
        hideAxesAndRules
        hideDataPoints
        disableScroll
        initialSpacing={0}
        endSpacing={0}
        yAxisOffset={minValue - scalePadding}
        maxValue={valueRange + scalePadding * 2}
        noOfSections={3}
        spacing={width / Math.max(chartData.length - 1, 1)}
        startFillColor={chartColor}
        endFillColor={chartColor}
        startOpacity={0.28}
        endOpacity={0.02}
        xAxisThickness={0}
        yAxisThickness={0}
      />
    </View>
  );
}
