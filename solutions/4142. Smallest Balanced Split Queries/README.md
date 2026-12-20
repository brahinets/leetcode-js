# 4142. Smallest Balanced Split Queries

## Hard

You are given a string `s` of length `n` consisting of lowercase English letters, and an array of strings `queries`, where `queries[j] = "c<sub>j</sub>d<sub>j</sub>"` is a string of two characters with `c<sub>j</sub> <= d<sub>j</sub>`.

For a query `queries[j]`, only letters that fall in the range from `c<sub>j</sub>` to `d<sub>j</sub>` **inclusive** are counted. Every other letter of `s` is **ignored**.

An index `i`, where `0 <= i < n - 1`, is a **balanced split** for that query if the number of **distinct** letters in the substring `s[0..i]` **equals** the number of **distinct** letters in the substring `s[i + 1..n - 1]`.

Return an integer array `ans`, where `ans[j]` is the **smallest** balanced split for `queries[j]`, or -1 if none exists.

**Constraints:**

- `2 <= n == s.length <= 10^5`
- `s` consists of lowercase English letters.
- `1 <= queries.length <= 10^5`
- `queries[j].length == 2`
- `queries[j]` consists of lowercase English letters.
- `queries[j][0] <= queries[j][1]`
