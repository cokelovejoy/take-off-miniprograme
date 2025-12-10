import { View, Text } from '@tarojs/components'
import { useState, useEffect } from 'react'
import { useLoad } from '@tarojs/taro'
import FlipNumber from './components/FlipNumber/FlipNumber'
import { generateGrowthParams } from '../../utils/numberGrowth'
import './flipCounter.scss'

/**
 * FlipCounter - 全国实时起飞人数主页面
 * 显示实时增长的起飞人数，使用数字跳动效果
 */
export default function FlipCounter() {
  const [total, setTotal] = useState(888888) // 初始人数
  const [lastIncrement, setLastIncrement] = useState(0) // 上次增长人数
  const [incrementKey, setIncrementKey] = useState(0) // 用于强制重新渲染增长提示

  useLoad(() => {
    console.log('FlipCounter page loaded')
  })

  // 随机增长逻辑
  useEffect(() => {
    const scheduleNextGrowth = () => {
      const { delay, increment } = generateGrowthParams()

      const timer = setTimeout(() => {
        setTotal(prev => prev + increment)
        setLastIncrement(increment)
        // 更新 key 强制重新渲染，触发淡入淡出动画
        setIncrementKey(prev => prev + 1)

        // 递归调用，实现持续增长
        scheduleNextGrowth()
      }, delay)

      return timer
    }

    const timer = scheduleNextGrowth()

    // 清理定时器
    return () => {
      clearTimeout(timer)
    }
  }, [])

  return (
    <View className='flip-counter'>
      {/* 星空背景层 */}
      <View className='bg-container'>
        <View className='stars'></View>
        <View className='stars2'></View>
        <View className='stars3'></View>
      </View>

      {/* 主内容区 */}
      <View className='content'>
        {/* 标题区域 */}
        <View className='title-section'>
          <Text className='title'>全国实时起飞人数</Text>
          <Text className='subtitle'>NATIONAL TAKEOFF COUNTER</Text>
        </View>

        {/* 飞机图标 */}
        <View className='plane-icon'>✈️</View>

        {/* 数字跳动显示 */}
        <FlipNumber total={total} />

        {/* 单位说明 */}
        <Text className='unit-text'>人</Text>

        {/* 实时增长提示 - 使用 key 强制重新渲染触发动画 */}
        {incrementKey > 0 && (
          <View className='increment-hint' key={incrementKey}>
            <Text className='increment-text'>+{lastIncrement} 人起飞</Text>
          </View>
        )}

        {/* 统计信息 */}
        <View className='stats-info'>
          <Text className='stats-text'>数据每1-3秒实时更新</Text>
        </View>
      </View>
    </View>
  )
}
