/**
 * 数字增长工具函数模块
 * 用于处理起飞人数的数字拆分、变化检测和随机增长逻辑
 */

/**
 * 拆分数字为固定位数的数组
 * @param {number} number - 要拆分的数字
 * @param {number} digits - 位数，默认6位
 * @returns {number[]} 数字数组，如 123 → [0,0,0,1,2,3]
 */
export const splitDigits = (number, digits = 6) => {
  return String(number).padStart(digits, '0').split('').map(Number)
}

/**
 * 比较两个数字，返回变化位置的索引数组
 * @param {number} oldNumber - 旧数字
 * @param {number} newNumber - 新数字
 * @returns {number[]} 变化位置的索引数组，如 [4, 5] 表示第5位和第6位变化
 */
export const getChangedPositions = (oldNumber, newNumber) => {
  const oldDigits = splitDigits(oldNumber)
  const newDigits = splitDigits(newNumber)

  return oldDigits
    .map((digit, index) => digit !== newDigits[index] ? index : -1)
    .filter(index => index !== -1)
}

/**
 * 生成随机增长参数
 * @returns {{delay: number, increment: number}}
 *   - delay: 延迟时间(ms)，范围1000-3000(1-3秒)
 *   - increment: 增长人数，范围1-10
 */
export const generateGrowthParams = () => {
  const delay = Math.random() * 2000 + 1000 // 1-3秒
  const increment = Math.floor(Math.random() * 10) + 1 // 1-10人
  return { delay, increment }
}

/**
 * 格式化数字，补零到指定位数
 * @param {number} number - 要格式化的数字
 * @param {number} digits - 位数，默认6位
 * @returns {string} 格式化后的字符串，如 "000123"
 */
export const formatNumber = (number, digits = 6) => {
  return String(number).padStart(digits, '0')
}
