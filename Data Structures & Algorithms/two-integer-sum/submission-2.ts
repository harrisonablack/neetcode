class Solution {
  /**
   * @param {number[]} nums
   * @param {number} target
   * @return {number[]}
   */
  twoSum(nums: number[], target: number): number[] {
    let m: Map<number, number> = new Map<number, number>()

    for (let i = 0; i < nums.length; i++) {
      m.set(nums[i], i)
    }

    for (let i = 0; i < nums.length; i++) {
      let diff = target - nums[i]

      if (m.has(diff) && m.get(diff) != i) {
        let v = m.get(diff)
        if (v) {
          return [v,i]
        }
      }
    }

    return []
  }
}