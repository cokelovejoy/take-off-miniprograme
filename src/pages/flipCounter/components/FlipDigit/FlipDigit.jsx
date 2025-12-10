import { View } from '@tarojs/components'
import { memo, useState, useEffect } from 'react'
import './FlipDigit.scss'

/**
 * FlipDigit - 单个数字跳动组件
 * 数字向上跳出消失，新数字从下方跳入
 *
 * @param {Object} props
 * @param {number} props.digit - 当前要显示的数字 (0-9)
 * @param {boolean} props.isFlipping - 是否正在动画中
 */
function FlipDigit({ digit, isFlipping }) {
  const [displayDigit, setDisplayDigit] = useState(digit)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isFlipping && digit !== displayDigit) {
      setIsAnimating(true)

      // 300ms 后切换数字（动画进行到一半）
      const timer = setTimeout(() => {
        setDisplayDigit(digit)
      }, 300)

      // 600ms 后结束动画
      const endTimer = setTimeout(() => {
        setIsAnimating(false)
      }, 600)

      return () => {
        clearTimeout(timer)
        clearTimeout(endTimer)
      }
    }
  }, [digit, isFlipping, displayDigit])

  return (
    <View className='jump-digit'>
      <View className={`digit-display ${isAnimating ? 'jump-active' : ''}`}>
        {displayDigit}
      </View>
    </View>
  )
}

// 使用 memo 优化
export default memo(FlipDigit, (prevProps, nextProps) => {
  return prevProps.digit === nextProps.digit && prevProps.isFlipping === nextProps.isFlipping
})
