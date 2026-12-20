# 4139. Longest Subsequence With Prime Differences I

## Easy

You are given an integer array `nums`.

A **subsequence** of `nums` is called **good** if the difference between the **indices** of every pair of **adjacent** elements in the subsequence is a **prime number**.

In other words, if a subsequence is `[nums[i1], nums[i2], ..., nums[ik]]`, where `i1 < i2 < ... < ik`, then `ij - i(j-1)` must be prime for every `2 <= j <= k`.

A subsequence consisting of a single element is always considered good.

Return the length of the **longest good subsequence** of `nums`.

**Constraints:**

- `2 <= nums.length <= 100`
- `1 <= nums[i] <= 100`
