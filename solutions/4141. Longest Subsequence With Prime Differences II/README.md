# 4141. Longest Subsequence With Prime Differences II

## Medium

You are given an integer array `nums`.

A **subsequence** of `nums` is called **good** if the **absolute** difference between every pair of **adjacent** elements in the subsequence is a **prime number**.

In other words, if a subsequence is `[nums[i1], nums[i2], ..., nums[ik]]`, where `i1 < i2 < ... < ik`, then `abs(nums[ij] - nums[i(j-1)])` must be prime for every `2 <= j <= k`.

A subsequence consisting of a single element is always considered good.

Return the length of the **longest good subsequence** of `nums`.

**Note:** Here, `abs(x - y)` represents the absolute difference between `x` and `y`.

**Constraints:**

- `2 <= nums.length <= 1000`
- `1 <= nums[i] <= 10^7`
