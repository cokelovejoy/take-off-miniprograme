import { View } from '@tarojs/components'
import { useState, useEffect, useRef, useMemo } from 'react'
import FlipDigit from '../FlipDigit/FlipDigit'
import { splitDigits } from '../../../../utils/numberGrowth'
import './FlipNumber.scss'

/**
 * FlipNumber - 数字翻板容器组件
 * 管理多个FlipDigit组件，实现整数的翻板显示
 *
 * @param {Object} props
 * @param {number} props.total - 当前总人数
 */
export default function FlipNumber({ total }) {
  const [changedPositions, setChangedPositions] = useState([])
  const prevTotalRef = useRef(total)

  // 监听total变化，计算哪些位需要翻转
  useEffect(() => {
    const prevTotal = prevTotalRef.current

    if (total !== prevTotal) {
      const oldDigits = splitDigits(prevTotal)
      const newDigits = splitDigits(total)

      // 找出变化的位置
      const changed = oldDigits
        .map((digit, index) => digit !== newDigits[index] ? index : -1)
        .filter(index => index !== -1)

      setChangedPositions(changed)
      prevTotalRef.current = total

      // 动画完成后清除标记
      const timer = setTimeout(() => {
        setChangedPositions([])
      }, 600)

      return () => clearTimeout(timer)
    }
  }, [total])

  // 使用 useMemo 缓存数字数组，避免不必要的重新计算
  const digits = useMemo(() => splitDigits(total), [total])

  return (
    <View className='flip-number'>
      {digits.map((digit, index) => (
        <FlipDigit
          key={index}
          digit={digit}
          isFlipping={changedPositions.includes(index)}
        />
      ))}
    </View>
  )
}
