<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts/core'
import { BarChart, LineChart } from 'echarts/charts'
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { CHART_PALETTE, CHART_THEME } from '../charts/theme.js'

echarts.use([BarChart, LineChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps({
  spec: { type: Object, required: true },
  height: { type: String, default: '320px' },
})

const chartEl = ref(null)
let chart = null
let resizeObserver = null

const reducedQuery =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null
const reducedMotion = ref(reducedQuery ? reducedQuery.matches : false)

const hasData = computed(() => {
  const { x, series } = props.spec
  return Array.isArray(x) && x.length > 0 && Array.isArray(series) && series.length > 0
})

const ariaLabel = computed(() => {
  const { title, note } = props.spec
  return note ? `${title}，${note}` : `${title || ''}`
})

function onReducedChange(event) {
  reducedMotion.value = event.matches
}

function buildOption() {
  const { spec } = props
  const yUnit = spec.yUnit || ''
  const series = spec.series.map((item, index) => {
    const color = CHART_PALETTE[index % CHART_PALETTE.length]
    if (spec.type === 'bar') {
      return {
        name: item.name,
        type: 'bar',
        data: item.data,
        barMaxWidth: 36,
        itemStyle: { color },
      }
    }
    return {
      name: item.name,
      type: 'line',
      data: item.data,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: { width: 2, color },
      itemStyle: { color },
    }
  })

  const axisLabel = {
    color: CHART_THEME.ink2,
    fontFamily: CHART_THEME.fontSans,
    fontSize: CHART_THEME.fontSize,
  }

  return {
    animation: !reducedMotion.value,
    color: CHART_PALETTE,
    textStyle: { fontFamily: CHART_THEME.fontSans, color: CHART_THEME.ink },
    grid: {
      left: 4,
      right: 12,
      top: series.length > 1 ? 44 : 16,
      bottom: 4,
      containLabel: true,
    },
    legend:
      series.length > 1
        ? {
            top: 0,
            left: 0,
            icon: 'rect',
            itemWidth: 10,
            itemHeight: 10,
            itemGap: 16,
            textStyle: {
              color: CHART_THEME.ink2,
              fontFamily: CHART_THEME.fontSans,
              fontSize: CHART_THEME.fontSize,
            },
          }
        : { show: false },
    tooltip: {
      trigger: 'axis',
      confine: true,
      ...CHART_THEME.tooltip,
      axisPointer: {
        type: spec.type === 'bar' ? 'shadow' : 'line',
        lineStyle: { color: CHART_THEME.rule },
        shadowStyle: { color: CHART_THEME.paperDeep },
      },
      valueFormatter: (value) =>
        value === undefined || value === null ? '' : `${value}${yUnit ? ` ${yUnit}` : ''}`,
    },
    xAxis: {
      type: 'category',
      data: spec.x,
      axisLine: { lineStyle: { color: CHART_THEME.rule } },
      axisTick: { show: false },
      axisLabel: { ...axisLabel, hideOverlap: true },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: CHART_THEME.rule } },
      axisLabel: {
        ...axisLabel,
        formatter: (value) => (yUnit ? `${value} ${yUnit}` : `${value}`),
      },
    },
    series,
  }
}

function disposeChart() {
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  if (chart) {
    chart.dispose()
    chart = null
  }
}

function initChart() {
  if (!hasData.value || !chartEl.value) return
  disposeChart()
  chart = echarts.init(chartEl.value)
  chart.setOption(buildOption(), { notMerge: true })
  resizeObserver = new ResizeObserver(() => {
    if (chart) chart.resize()
  })
  resizeObserver.observe(chartEl.value)
}

function rerender() {
  if (!chart) return
  chart.setOption(buildOption(), { notMerge: true })
}

onMounted(() => {
  if (reducedQuery && reducedQuery.addEventListener) {
    reducedQuery.addEventListener('change', onReducedChange)
  }
  if (hasData.value) initChart()
})

onBeforeUnmount(() => {
  if (reducedQuery && reducedQuery.removeEventListener) {
    reducedQuery.removeEventListener('change', onReducedChange)
  }
  disposeChart()
})

watch(
  () => props.spec,
  () => rerender(),
  { deep: true },
)

watch(reducedMotion, () => rerender())

watch(hasData, async (ok) => {
  if (ok) {
    await nextTick()
    initChart()
  } else {
    disposeChart()
  }
})
</script>

<template>
  <div class="echart" :style="{ height }" role="img" :aria-label="ariaLabel">
    <div v-if="hasData" ref="chartEl" class="echart-canvas"></div>
    <p v-else class="echart-empty">暂无图表数据</p>
  </div>
</template>

<style scoped>
.echart {
  position: relative;
  width: 100%;
  min-width: 0;
}

.echart-canvas {
  width: 100%;
  height: 100%;
}

.echart-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  border: 1px solid var(--color-rule);
  background: var(--color-paper-deep);
  font-family: var(--font-sans);
  font-size: var(--fs-small);
  color: var(--color-ink-2);
}

@media (max-width: 767px) {
  .echart {
    min-height: 260px;
  }
}
</style>
