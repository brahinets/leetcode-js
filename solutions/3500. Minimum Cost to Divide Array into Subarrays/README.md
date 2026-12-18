# 3500. Minimum Cost to Divide Array into Subarrays

## Hard

You are given two integer arrays, `nums` and `cost`, of the same size, and an integer `k`.

You can divide `nums` into subarrays. The cost of the `i`<sup>th</sup> subarray consisting of elements `nums[l..r]` is:

- `(nums[0] + nums[1] + ... + nums[r] + k * i) * (cost[l] + cost[l + 1] + ... + cost[r])`.

**Note** that `i` represents the order of the subarray: 1 for the first subarray, 2 for the second, and so on.

Return the **minimum** total cost possible from any valid division.

**Constraints:**

- `1 <= nums.length <= 1000`
- `cost.length == nums.length`
- `1 <= nums[i], k <= 1000`
- `-1000 <= cost[i] <= 1000`
