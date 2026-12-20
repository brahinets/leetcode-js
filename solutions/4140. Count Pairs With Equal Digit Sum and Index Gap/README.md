# 4140. Count Pairs With Equal Digit Sum and Index Gap

## Medium

You are given an integer array `nums` of length `n` and an integer `d`.

A pair of indices `(i, j)` is **valid** if:

- `0 <= i < j < n`
- `j - i >= d`
- The sum of digits of `nums[i]` equals the sum of digits of `nums[j]`.

Return the **number** of valid pairs.

**Constraints:**

- `1 <= n == nums.length <= 10^5`
- `1 <= nums[i] <= 10^9`
- `1 <= d <= n`
