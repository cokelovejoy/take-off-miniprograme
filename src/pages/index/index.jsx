import { View, Text, Button } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import './index.scss'

export default function Index () {
  useLoad(() => {
    console.log('Page loaded.')
  })

  const handleTakeOff = () => {
    console.log('现在起飞！')
    // TODO: 实现起飞逻辑
  }

  const handleViewCount = () => {
    console.log('查看起飞人数')
    // TODO: 实现查看人数逻辑
  }

  return (
    <View className='index'>
      {/* 动画背景层 */}
      <View className='bg-container'>
        <View className='stars'></View>
        <View className='stars2'></View>
        <View className='stars3'></View>
      </View>

      {/* 主内容区 */}
      <View className='content'>
        <View className='title-section'>
          <Text className='title'>起飞计数器</Text>
          <Text className='subtitle'>全国实时统计</Text>
        </View>

        <View className='plane-icon'>✈️</View>

        <View className='button-group'>
          <Button className='btn btn-primary' onClick={handleTakeOff}>
            <Text className='btn-text'>🚀 现在起飞</Text>
          </Button>

          <Button className='btn btn-secondary' onClick={handleViewCount}>
            <Text className='btn-text'>📊 查看起飞人数</Text>
          </Button>
        </View>
      </View>
    </View>
  )
}
