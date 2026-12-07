# 2086. Minimum Number of Food Buckets to Feed the Hamsters

## Medium

You are given a **0-indexed** string `hamsters` where `hamsters[i]` is either:

- `'H'` indicates that you have a hamster at index `i`, or
- `'.'` indicates an empty space at index `i`.

You should add **at least one** food bucket in every empty index `i` such that every hamster has
a bucket adjacent to it (left or right). Return the **minimum** number of food buckets you should
add to feed all the hamsters, or `-1` if it is impossible to feed all of them.

Note: A hamster can only be fed by a bucket placed at an index adjacent to it, and a single food
bucket can be adjacent to multiple hamsters.

### Constraints:

- `1 <= hamsters.length <= 10^5`
- `hamsters[i]` is either `'H'` or `'.'`
