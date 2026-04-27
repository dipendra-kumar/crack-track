export const DSA_PHASES = [
  {
    id: "dsa-phase1",
    title: "Arrays & Strings",
    icon: "LayoutList",
    color: "#E8590C",
    topics: [
      {
        id: "dsa-p1t1",
        title: "Two Pointers",
        details:
          "Use two pointers moving towards each other or in the same direction to solve problems in O(n). Common patterns: left/right squeeze, fast/slow pointer, partition. Key insight: reduces nested loops to single pass.",
        problems: [
          { id: "dsa-p1t1-q1", title: "Two Sum II - Input Array Is Sorted", difficulty: "Medium", source: "LC 167", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
          { id: "dsa-p1t1-q2", title: "3Sum", difficulty: "Medium", source: "LC 15", url: "https://leetcode.com/problems/3sum/" },
          { id: "dsa-p1t1-q3", title: "Container With Most Water", difficulty: "Medium", source: "LC 11", url: "https://leetcode.com/problems/container-with-most-water/" },
          { id: "dsa-p1t1-q4", title: "Trapping Rain Water", difficulty: "Hard", source: "LC 42", url: "https://leetcode.com/problems/trapping-rain-water/" },
          { id: "dsa-p1t1-q5", title: "Valid Palindrome", difficulty: "Easy", source: "LC 125", url: "https://leetcode.com/problems/valid-palindrome/" },
          { id: "dsa-p1t1-q6", title: "Remove Duplicates from Sorted Array", difficulty: "Easy", source: "LC 26", url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
          { id: "dsa-p1t1-q7", title: "Sort Colors (Dutch National Flag)", difficulty: "Medium", source: "LC 75", url: "https://leetcode.com/problems/sort-colors/" },
        ],
      },
      {
        id: "dsa-p1t2",
        title: "Sliding Window",
        details:
          "Maintain a window [left, right] that expands/shrinks based on conditions. Fixed-size window vs variable-size window. Track window state with hashmap or counter. Time complexity: O(n) amortized.",
        problems: [
          { id: "dsa-p1t2-q1", title: "Best Time to Buy and Sell Stock", difficulty: "Easy", source: "LC 121", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
          { id: "dsa-p1t2-q2", title: "Longest Substring Without Repeating Characters", difficulty: "Medium", source: "LC 3", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
          { id: "dsa-p1t2-q3", title: "Minimum Window Substring", difficulty: "Hard", source: "LC 76", url: "https://leetcode.com/problems/minimum-window-substring/" },
          { id: "dsa-p1t2-q4", title: "Longest Repeating Character Replacement", difficulty: "Medium", source: "LC 424", url: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
          { id: "dsa-p1t2-q5", title: "Permutation in String", difficulty: "Medium", source: "LC 567", url: "https://leetcode.com/problems/permutation-in-string/" },
          { id: "dsa-p1t2-q6", title: "Maximum Average Subarray I", difficulty: "Easy", source: "LC 643", url: "https://leetcode.com/problems/maximum-average-subarray-i/" },
          { id: "dsa-p1t2-q7", title: "Sliding Window Maximum", difficulty: "Hard", source: "LC 239", url: "https://leetcode.com/problems/sliding-window-maximum/" },
        ],
      },
      {
        id: "dsa-p1t3",
        title: "Prefix Sum",
        details:
          "Precompute cumulative sums to answer range-sum queries in O(1). prefix[i] = sum of elements from index 0 to i-1. Range sum [l, r] = prefix[r+1] - prefix[l]. Extends to 2D prefix sums for matrix problems.",
        problems: [
          { id: "dsa-p1t3-q1", title: "Running Sum of 1d Array", difficulty: "Easy", source: "LC 1480", url: "https://leetcode.com/problems/running-sum-of-1d-array/" },
          { id: "dsa-p1t3-q2", title: "Subarray Sum Equals K", difficulty: "Medium", source: "LC 560", url: "https://leetcode.com/problems/subarray-sum-equals-k/" },
          { id: "dsa-p1t3-q3", title: "Product of Array Except Self", difficulty: "Medium", source: "LC 238", url: "https://leetcode.com/problems/product-of-array-except-self/" },
          { id: "dsa-p1t3-q4", title: "Contiguous Array", difficulty: "Medium", source: "LC 525", url: "https://leetcode.com/problems/contiguous-array/" },
          { id: "dsa-p1t3-q5", title: "Range Sum Query - Immutable", difficulty: "Easy", source: "LC 303", url: "https://leetcode.com/problems/range-sum-query-immutable/" },
          { id: "dsa-p1t3-q6", title: "Range Sum Query 2D - Immutable", difficulty: "Medium", source: "LC 304", url: "https://leetcode.com/problems/range-sum-query-2d-immutable/" },
        ],
      },
      {
        id: "dsa-p1t4",
        title: "String Manipulation",
        details:
          "Pattern matching, anagram detection, palindrome checks, string building. Know your language's string operations and their time complexities. StringBuilder for concatenation. KMP for pattern matching.",
        problems: [
          { id: "dsa-p1t4-q1", title: "Valid Anagram", difficulty: "Easy", source: "LC 242", url: "https://leetcode.com/problems/valid-anagram/" },
          { id: "dsa-p1t4-q2", title: "Group Anagrams", difficulty: "Medium", source: "LC 49", url: "https://leetcode.com/problems/group-anagrams/" },
          { id: "dsa-p1t4-q3", title: "Longest Palindromic Substring", difficulty: "Medium", source: "LC 5", url: "https://leetcode.com/problems/longest-palindromic-substring/" },
          { id: "dsa-p1t4-q4", title: "String to Integer (atoi)", difficulty: "Medium", source: "LC 8", url: "https://leetcode.com/problems/string-to-integer-atoi/" },
          { id: "dsa-p1t4-q5", title: "Longest Common Prefix", difficulty: "Easy", source: "LC 14", url: "https://leetcode.com/problems/longest-common-prefix/" },
          { id: "dsa-p1t4-q6", title: "Encode and Decode Strings", difficulty: "Medium", source: "LC 271", url: "https://leetcode.com/problems/encode-and-decode-strings/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase2",
    title: "Hashing",
    icon: "Hash",
    color: "#1971C2",
    topics: [
      {
        id: "dsa-p2t1",
        title: "HashMap / HashSet Patterns",
        details:
          "Use hashmaps for O(1) lookup, counting, and grouping. Frequency counting, two-sum pattern, existence checks. HashSet for deduplication. Understand collision handling (chaining, open addressing) and load factor.",
        problems: [
          { id: "dsa-p2t1-q1", title: "Two Sum", difficulty: "Easy", source: "LC 1", url: "https://leetcode.com/problems/two-sum/" },
          { id: "dsa-p2t1-q2", title: "Contains Duplicate", difficulty: "Easy", source: "LC 217", url: "https://leetcode.com/problems/contains-duplicate/" },
          { id: "dsa-p2t1-q3", title: "Longest Consecutive Sequence", difficulty: "Medium", source: "LC 128", url: "https://leetcode.com/problems/longest-consecutive-sequence/" },
          { id: "dsa-p2t1-q4", title: "Top K Frequent Elements", difficulty: "Medium", source: "LC 347", url: "https://leetcode.com/problems/top-k-frequent-elements/" },
          { id: "dsa-p2t1-q5", title: "Valid Sudoku", difficulty: "Medium", source: "LC 36", url: "https://leetcode.com/problems/valid-sudoku/" },
          { id: "dsa-p2t1-q6", title: "First Missing Positive", difficulty: "Hard", source: "LC 41", url: "https://leetcode.com/problems/first-missing-positive/" },
          { id: "dsa-p2t1-q7", title: "Intersection of Two Arrays II", difficulty: "Easy", source: "LC 350", url: "https://leetcode.com/problems/intersection-of-two-arrays-ii/" },
          { id: "dsa-p2t1-q8", title: "4Sum II", difficulty: "Medium", source: "LC 454", url: "https://leetcode.com/problems/4sum-ii/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase3",
    title: "Recursion & Backtracking",
    icon: "RotateCcw",
    color: "#2F9E44",
    topics: [
      {
        id: "dsa-p3t1",
        title: "Recursion Fundamentals",
        details:
          "Break problems into smaller subproblems. Identify base case and recursive case. Understand call stack and stack overflow risks. Tail recursion optimization. Recursion tree visualization for time complexity analysis.",
        problems: [
          { id: "dsa-p3t1-q1", title: "Pow(x, n)", difficulty: "Medium", source: "LC 50", url: "https://leetcode.com/problems/powx-n/" },
          { id: "dsa-p3t1-q2", title: "Reverse Linked List (recursive)", difficulty: "Easy", source: "LC 206", url: "https://leetcode.com/problems/reverse-linked-list/" },
          { id: "dsa-p3t1-q3", title: "Merge Two Sorted Lists (recursive)", difficulty: "Easy", source: "LC 21", url: "https://leetcode.com/problems/merge-two-sorted-lists/" },
          { id: "dsa-p3t1-q4", title: "Fibonacci Number", difficulty: "Easy", source: "LC 509", url: "https://leetcode.com/problems/fibonacci-number/" },
          { id: "dsa-p3t1-q5", title: "Climbing Stairs", difficulty: "Easy", source: "LC 70", url: "https://leetcode.com/problems/climbing-stairs/" },
        ],
      },
      {
        id: "dsa-p3t2",
        title: "Backtracking",
        details:
          "Explore all possible solutions by building candidates incrementally. Abandon a candidate (backtrack) as soon as it's clear it cannot lead to a valid solution. Template: choose \u2192 explore \u2192 unchoose. Used for permutations, combinations, subsets, constraint satisfaction.",
        problems: [
          { id: "dsa-p3t2-q1", title: "Subsets", difficulty: "Medium", source: "LC 78", url: "https://leetcode.com/problems/subsets/" },
          { id: "dsa-p3t2-q2", title: "Permutations", difficulty: "Medium", source: "LC 46", url: "https://leetcode.com/problems/permutations/" },
          { id: "dsa-p3t2-q3", title: "Combination Sum", difficulty: "Medium", source: "LC 39", url: "https://leetcode.com/problems/combination-sum/" },
          { id: "dsa-p3t2-q4", title: "Word Search", difficulty: "Medium", source: "LC 79", url: "https://leetcode.com/problems/word-search/" },
          { id: "dsa-p3t2-q5", title: "Palindrome Partitioning", difficulty: "Medium", source: "LC 131", url: "https://leetcode.com/problems/palindrome-partitioning/" },
          { id: "dsa-p3t2-q6", title: "N-Queens", difficulty: "Hard", source: "LC 51", url: "https://leetcode.com/problems/n-queens/" },
          { id: "dsa-p3t2-q7", title: "Letter Combinations of a Phone Number", difficulty: "Medium", source: "LC 17", url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/" },
          { id: "dsa-p3t2-q8", title: "Generate Parentheses", difficulty: "Medium", source: "LC 22", url: "https://leetcode.com/problems/generate-parentheses/" },
          { id: "dsa-p3t2-q9", title: "Sudoku Solver", difficulty: "Hard", source: "LC 37", url: "https://leetcode.com/problems/sudoku-solver/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase4",
    title: "Linked Lists",
    icon: "Link",
    color: "#7048E8",
    topics: [
      {
        id: "dsa-p4t1",
        title: "Singly & Doubly Linked Lists",
        details:
          "Node-based data structure with O(1) insert/delete at known positions. Dummy head technique simplifies edge cases. Runner (fast/slow) technique for cycle detection, finding middle, etc. Understand when to use linked list vs array.",
        problems: [
          { id: "dsa-p4t1-q1", title: "Reverse Linked List", difficulty: "Easy", source: "LC 206", url: "https://leetcode.com/problems/reverse-linked-list/" },
          { id: "dsa-p4t1-q2", title: "Merge Two Sorted Lists", difficulty: "Easy", source: "LC 21", url: "https://leetcode.com/problems/merge-two-sorted-lists/" },
          { id: "dsa-p4t1-q3", title: "Linked List Cycle", difficulty: "Easy", source: "LC 141", url: "https://leetcode.com/problems/linked-list-cycle/" },
          { id: "dsa-p4t1-q4", title: "Linked List Cycle II", difficulty: "Medium", source: "LC 142", url: "https://leetcode.com/problems/linked-list-cycle-ii/" },
          { id: "dsa-p4t1-q5", title: "Remove Nth Node From End of List", difficulty: "Medium", source: "LC 19", url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
          { id: "dsa-p4t1-q6", title: "Reorder List", difficulty: "Medium", source: "LC 143", url: "https://leetcode.com/problems/reorder-list/" },
          { id: "dsa-p4t1-q7", title: "Add Two Numbers", difficulty: "Medium", source: "LC 2", url: "https://leetcode.com/problems/add-two-numbers/" },
          { id: "dsa-p4t1-q8", title: "LRU Cache", difficulty: "Medium", source: "LC 146", url: "https://leetcode.com/problems/lru-cache/" },
          { id: "dsa-p4t1-q9", title: "Merge k Sorted Lists", difficulty: "Hard", source: "LC 23", url: "https://leetcode.com/problems/merge-k-sorted-lists/" },
          { id: "dsa-p4t1-q10", title: "Copy List with Random Pointer", difficulty: "Medium", source: "LC 138", url: "https://leetcode.com/problems/copy-list-with-random-pointer/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase5",
    title: "Stacks & Queues",
    icon: "Rows3",
    color: "#E64980",
    topics: [
      {
        id: "dsa-p5t1",
        title: "Stack Patterns",
        details:
          "LIFO structure. Monotonic stack for next-greater/next-smaller element problems. Use for expression evaluation, matching brackets, undo operations. Call stack simulation for iterative tree traversals.",
        problems: [
          { id: "dsa-p5t1-q1", title: "Valid Parentheses", difficulty: "Easy", source: "LC 20", url: "https://leetcode.com/problems/valid-parentheses/" },
          { id: "dsa-p5t1-q2", title: "Min Stack", difficulty: "Medium", source: "LC 155", url: "https://leetcode.com/problems/min-stack/" },
          { id: "dsa-p5t1-q3", title: "Evaluate Reverse Polish Notation", difficulty: "Medium", source: "LC 150", url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/" },
          { id: "dsa-p5t1-q4", title: "Daily Temperatures", difficulty: "Medium", source: "LC 739", url: "https://leetcode.com/problems/daily-temperatures/" },
          { id: "dsa-p5t1-q5", title: "Largest Rectangle in Histogram", difficulty: "Hard", source: "LC 84", url: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
          { id: "dsa-p5t1-q6", title: "Car Fleet", difficulty: "Medium", source: "LC 853", url: "https://leetcode.com/problems/car-fleet/" },
          { id: "dsa-p5t1-q7", title: "Next Greater Element I", difficulty: "Easy", source: "LC 496", url: "https://leetcode.com/problems/next-greater-element-i/" },
        ],
      },
      {
        id: "dsa-p5t2",
        title: "Queue & Deque Patterns",
        details:
          "FIFO structure. BFS uses queue. Deque (double-ended queue) for sliding window maximum/minimum. Priority queue (heap) for scheduling, top-k problems. Circular queue for fixed-size buffers.",
        problems: [
          { id: "dsa-p5t2-q1", title: "Implement Queue using Stacks", difficulty: "Easy", source: "LC 232", url: "https://leetcode.com/problems/implement-queue-using-stacks/" },
          { id: "dsa-p5t2-q2", title: "Implement Stack using Queues", difficulty: "Easy", source: "LC 225", url: "https://leetcode.com/problems/implement-stack-using-queues/" },
          { id: "dsa-p5t2-q3", title: "Design Circular Queue", difficulty: "Medium", source: "LC 622", url: "https://leetcode.com/problems/design-circular-queue/" },
          { id: "dsa-p5t2-q4", title: "Sliding Window Maximum", difficulty: "Hard", source: "LC 239", url: "https://leetcode.com/problems/sliding-window-maximum/" },
          { id: "dsa-p5t2-q5", title: "Task Scheduler", difficulty: "Medium", source: "LC 621", url: "https://leetcode.com/problems/task-scheduler/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase6",
    title: "Trees",
    icon: "GitFork",
    color: "#D9480F",
    topics: [
      {
        id: "dsa-p6t1",
        title: "Binary Tree Traversals",
        details:
          "Inorder (left-root-right), Preorder (root-left-right), Postorder (left-right-root), Level-order (BFS). Iterative vs recursive implementations. Morris traversal for O(1) space. DFS vs BFS tradeoffs.",
        problems: [
          { id: "dsa-p6t1-q1", title: "Binary Tree Inorder Traversal", difficulty: "Easy", source: "LC 94", url: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
          { id: "dsa-p6t1-q2", title: "Binary Tree Level Order Traversal", difficulty: "Medium", source: "LC 102", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
          { id: "dsa-p6t1-q3", title: "Maximum Depth of Binary Tree", difficulty: "Easy", source: "LC 104", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
          { id: "dsa-p6t1-q4", title: "Invert Binary Tree", difficulty: "Easy", source: "LC 226", url: "https://leetcode.com/problems/invert-binary-tree/" },
          { id: "dsa-p6t1-q5", title: "Same Tree", difficulty: "Easy", source: "LC 100", url: "https://leetcode.com/problems/same-tree/" },
          { id: "dsa-p6t1-q6", title: "Symmetric Tree", difficulty: "Easy", source: "LC 101", url: "https://leetcode.com/problems/symmetric-tree/" },
          { id: "dsa-p6t1-q7", title: "Diameter of Binary Tree", difficulty: "Easy", source: "LC 543", url: "https://leetcode.com/problems/diameter-of-binary-tree/" },
        ],
      },
      {
        id: "dsa-p6t2",
        title: "Binary Search Tree (BST)",
        details:
          "Left child < parent < right child. Inorder traversal gives sorted order. Search, insert, delete in O(h). Balanced BSTs (AVL, Red-Black) guarantee O(log n). Understand BST property validation.",
        problems: [
          { id: "dsa-p6t2-q1", title: "Validate Binary Search Tree", difficulty: "Medium", source: "LC 98", url: "https://leetcode.com/problems/validate-binary-search-tree/" },
          { id: "dsa-p6t2-q2", title: "Kth Smallest Element in a BST", difficulty: "Medium", source: "LC 230", url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
          { id: "dsa-p6t2-q3", title: "Lowest Common Ancestor of a BST", difficulty: "Medium", source: "LC 235", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
          { id: "dsa-p6t2-q4", title: "Convert Sorted Array to BST", difficulty: "Easy", source: "LC 108", url: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/" },
          { id: "dsa-p6t2-q5", title: "Delete Node in a BST", difficulty: "Medium", source: "LC 450", url: "https://leetcode.com/problems/delete-node-in-a-bst/" },
          { id: "dsa-p6t2-q6", title: "Serialize and Deserialize BST", difficulty: "Medium", source: "LC 449", url: "https://leetcode.com/problems/serialize-and-deserialize-bst/" },
        ],
      },
      {
        id: "dsa-p6t3",
        title: "Advanced Tree Problems",
        details:
          "Path sum problems, tree construction from traversals, lowest common ancestor in binary tree, balanced tree checks. Trie (prefix tree) for string operations. Segment tree for range queries.",
        problems: [
          { id: "dsa-p6t3-q1", title: "Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", source: "LC 236", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
          { id: "dsa-p6t3-q2", title: "Binary Tree Maximum Path Sum", difficulty: "Hard", source: "LC 124", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
          { id: "dsa-p6t3-q3", title: "Construct Binary Tree from Preorder and Inorder", difficulty: "Medium", source: "LC 105", url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" },
          { id: "dsa-p6t3-q4", title: "Serialize and Deserialize Binary Tree", difficulty: "Hard", source: "LC 297", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },
          { id: "dsa-p6t3-q5", title: "Binary Tree Right Side View", difficulty: "Medium", source: "LC 199", url: "https://leetcode.com/problems/binary-tree-right-side-view/" },
          { id: "dsa-p6t3-q6", title: "Count Good Nodes in Binary Tree", difficulty: "Medium", source: "LC 1448", url: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/" },
          { id: "dsa-p6t3-q7", title: "Balanced Binary Tree", difficulty: "Easy", source: "LC 110", url: "https://leetcode.com/problems/balanced-binary-tree/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase7",
    title: "Heaps & Priority Queues",
    icon: "Mountain",
    color: "#0C8599",
    topics: [
      {
        id: "dsa-p7t1",
        title: "Heap Operations & Patterns",
        details:
          "Min-heap and max-heap. Insert and extract in O(log n). Heapify array in O(n). Use for: top-k problems, median finding (two heaps), merge k sorted lists, scheduling. Priority queue is the abstract interface over heap.",
        problems: [
          { id: "dsa-p7t1-q1", title: "Kth Largest Element in an Array", difficulty: "Medium", source: "LC 215", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
          { id: "dsa-p7t1-q2", title: "Top K Frequent Elements", difficulty: "Medium", source: "LC 347", url: "https://leetcode.com/problems/top-k-frequent-elements/" },
          { id: "dsa-p7t1-q3", title: "Find Median from Data Stream", difficulty: "Hard", source: "LC 295", url: "https://leetcode.com/problems/find-median-from-data-stream/" },
          { id: "dsa-p7t1-q4", title: "Merge k Sorted Lists", difficulty: "Hard", source: "LC 23", url: "https://leetcode.com/problems/merge-k-sorted-lists/" },
          { id: "dsa-p7t1-q5", title: "K Closest Points to Origin", difficulty: "Medium", source: "LC 973", url: "https://leetcode.com/problems/k-closest-points-to-origin/" },
          { id: "dsa-p7t1-q6", title: "Last Stone Weight", difficulty: "Easy", source: "LC 1046", url: "https://leetcode.com/problems/last-stone-weight/" },
          { id: "dsa-p7t1-q7", title: "Reorganize String", difficulty: "Medium", source: "LC 767", url: "https://leetcode.com/problems/reorganize-string/" },
          { id: "dsa-p7t1-q8", title: "Kth Largest Element in a Stream", difficulty: "Easy", source: "LC 703", url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase8",
    title: "Graphs",
    icon: "Waypoints",
    color: "#9C36B5",
    topics: [
      {
        id: "dsa-p8t1",
        title: "Graph Traversals (BFS & DFS)",
        details:
          "Represent graphs as adjacency list or matrix. BFS: shortest path in unweighted graphs, level-order. DFS: connected components, cycle detection, topological sort. Track visited nodes to avoid infinite loops.",
        problems: [
          { id: "dsa-p8t1-q1", title: "Number of Islands", difficulty: "Medium", source: "LC 200", url: "https://leetcode.com/problems/number-of-islands/" },
          { id: "dsa-p8t1-q2", title: "Clone Graph", difficulty: "Medium", source: "LC 133", url: "https://leetcode.com/problems/clone-graph/" },
          { id: "dsa-p8t1-q3", title: "Pacific Atlantic Water Flow", difficulty: "Medium", source: "LC 417", url: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
          { id: "dsa-p8t1-q4", title: "Rotting Oranges", difficulty: "Medium", source: "LC 994", url: "https://leetcode.com/problems/rotting-oranges/" },
          { id: "dsa-p8t1-q5", title: "Surrounded Regions", difficulty: "Medium", source: "LC 130", url: "https://leetcode.com/problems/surrounded-regions/" },
          { id: "dsa-p8t1-q6", title: "Word Ladder", difficulty: "Hard", source: "LC 127", url: "https://leetcode.com/problems/word-ladder/" },
          { id: "dsa-p8t1-q7", title: "Walls and Gates", difficulty: "Medium", source: "LC 286", url: "https://leetcode.com/problems/walls-and-gates/" },
          { id: "dsa-p8t1-q8", title: "Max Area of Island", difficulty: "Medium", source: "LC 695", url: "https://leetcode.com/problems/max-area-of-island/" },
        ],
      },
      {
        id: "dsa-p8t2",
        title: "Topological Sort",
        details:
          "Linear ordering of vertices in a DAG such that for every edge u\u2192v, u comes before v. Kahn's algorithm (BFS with indegree). DFS-based approach. Used for: task scheduling, build systems, course prerequisites.",
        problems: [
          { id: "dsa-p8t2-q1", title: "Course Schedule", difficulty: "Medium", source: "LC 207", url: "https://leetcode.com/problems/course-schedule/" },
          { id: "dsa-p8t2-q2", title: "Course Schedule II", difficulty: "Medium", source: "LC 210", url: "https://leetcode.com/problems/course-schedule-ii/" },
          { id: "dsa-p8t2-q3", title: "Alien Dictionary", difficulty: "Hard", source: "LC 269", url: "https://leetcode.com/problems/alien-dictionary/" },
          { id: "dsa-p8t2-q4", title: "Minimum Height Trees", difficulty: "Medium", source: "LC 310", url: "https://leetcode.com/problems/minimum-height-trees/" },
          { id: "dsa-p8t2-q5", title: "Sequence Reconstruction", difficulty: "Medium", source: "LC 444", url: "https://leetcode.com/problems/sequence-reconstruction/" },
        ],
      },
      {
        id: "dsa-p8t3",
        title: "Union-Find (Disjoint Set)",
        details:
          "Track connected components efficiently. Union by rank + path compression gives near O(1) operations. Used for: connected components, cycle detection in undirected graphs, Kruskal's MST, accounts merge.",
        problems: [
          { id: "dsa-p8t3-q1", title: "Number of Connected Components", difficulty: "Medium", source: "LC 323", url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/" },
          { id: "dsa-p8t3-q2", title: "Redundant Connection", difficulty: "Medium", source: "LC 684", url: "https://leetcode.com/problems/redundant-connection/" },
          { id: "dsa-p8t3-q3", title: "Accounts Merge", difficulty: "Medium", source: "LC 721", url: "https://leetcode.com/problems/accounts-merge/" },
          { id: "dsa-p8t3-q4", title: "Graph Valid Tree", difficulty: "Medium", source: "LC 261", url: "https://leetcode.com/problems/graph-valid-tree/" },
          { id: "dsa-p8t3-q5", title: "Longest Consecutive Sequence", difficulty: "Medium", source: "LC 128", url: "https://leetcode.com/problems/longest-consecutive-sequence/" },
        ],
      },
      {
        id: "dsa-p8t4",
        title: "Shortest Path Algorithms",
        details:
          "Dijkstra's: single-source shortest path for non-negative weights, O((V+E)logV) with min-heap. Bellman-Ford: handles negative weights, O(VE). Floyd-Warshall: all-pairs shortest path, O(V\u00B3). BFS for unweighted graphs.",
        problems: [
          { id: "dsa-p8t4-q1", title: "Network Delay Time", difficulty: "Medium", source: "LC 743", url: "https://leetcode.com/problems/network-delay-time/" },
          { id: "dsa-p8t4-q2", title: "Cheapest Flights Within K Stops", difficulty: "Medium", source: "LC 787", url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/" },
          { id: "dsa-p8t4-q3", title: "Path with Minimum Effort", difficulty: "Medium", source: "LC 1631", url: "https://leetcode.com/problems/path-with-minimum-effort/" },
          { id: "dsa-p8t4-q4", title: "Swim in Rising Water", difficulty: "Hard", source: "LC 778", url: "https://leetcode.com/problems/swim-in-rising-water/" },
          { id: "dsa-p8t4-q5", title: "Find the City With the Smallest Number of Neighbors", difficulty: "Medium", source: "LC 1334", url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase9",
    title: "Binary Search",
    icon: "Search",
    color: "#C2255C",
    topics: [
      {
        id: "dsa-p9t1",
        title: "Binary Search Patterns",
        details:
          "Search in O(log n) on sorted data. Variants: find exact match, find first/last occurrence, search in rotated array, search on answer (minimize/maximize). Key: identify the monotonic property to binary search on.",
        problems: [
          { id: "dsa-p9t1-q1", title: "Binary Search", difficulty: "Easy", source: "LC 704", url: "https://leetcode.com/problems/binary-search/" },
          { id: "dsa-p9t1-q2", title: "Search in Rotated Sorted Array", difficulty: "Medium", source: "LC 33", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
          { id: "dsa-p9t1-q3", title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", source: "LC 153", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
          { id: "dsa-p9t1-q4", title: "Search a 2D Matrix", difficulty: "Medium", source: "LC 74", url: "https://leetcode.com/problems/search-a-2d-matrix/" },
          { id: "dsa-p9t1-q5", title: "Koko Eating Bananas", difficulty: "Medium", source: "LC 875", url: "https://leetcode.com/problems/koko-eating-bananas/" },
          { id: "dsa-p9t1-q6", title: "Median of Two Sorted Arrays", difficulty: "Hard", source: "LC 4", url: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
          { id: "dsa-p9t1-q7", title: "Find Peak Element", difficulty: "Medium", source: "LC 162", url: "https://leetcode.com/problems/find-peak-element/" },
          { id: "dsa-p9t1-q8", title: "Time Based Key-Value Store", difficulty: "Medium", source: "LC 981", url: "https://leetcode.com/problems/time-based-key-value-store/" },
          { id: "dsa-p9t1-q9", title: "Split Array Largest Sum", difficulty: "Hard", source: "LC 410", url: "https://leetcode.com/problems/split-array-largest-sum/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase10",
    title: "Dynamic Programming",
    icon: "Lightbulb",
    color: "#F76707",
    topics: [
      {
        id: "dsa-p10t1",
        title: "1D Dynamic Programming",
        details:
          "Build solutions bottom-up from subproblems. Identify state, transition, and base case. Memoization (top-down) vs Tabulation (bottom-up). Space optimization by keeping only previous states. Common patterns: climbing stairs, house robber, coin change.",
        problems: [
          { id: "dsa-p10t1-q1", title: "Climbing Stairs", difficulty: "Easy", source: "LC 70", url: "https://leetcode.com/problems/climbing-stairs/" },
          { id: "dsa-p10t1-q2", title: "House Robber", difficulty: "Medium", source: "LC 198", url: "https://leetcode.com/problems/house-robber/" },
          { id: "dsa-p10t1-q3", title: "House Robber II", difficulty: "Medium", source: "LC 213", url: "https://leetcode.com/problems/house-robber-ii/" },
          { id: "dsa-p10t1-q4", title: "Coin Change", difficulty: "Medium", source: "LC 322", url: "https://leetcode.com/problems/coin-change/" },
          { id: "dsa-p10t1-q5", title: "Longest Increasing Subsequence", difficulty: "Medium", source: "LC 300", url: "https://leetcode.com/problems/longest-increasing-subsequence/" },
          { id: "dsa-p10t1-q6", title: "Word Break", difficulty: "Medium", source: "LC 139", url: "https://leetcode.com/problems/word-break/" },
          { id: "dsa-p10t1-q7", title: "Decode Ways", difficulty: "Medium", source: "LC 91", url: "https://leetcode.com/problems/decode-ways/" },
          { id: "dsa-p10t1-q8", title: "Maximum Subarray (Kadane's)", difficulty: "Medium", source: "LC 53", url: "https://leetcode.com/problems/maximum-subarray/" },
        ],
      },
      {
        id: "dsa-p10t2",
        title: "2D Dynamic Programming",
        details:
          "State depends on two dimensions (e.g., grid position, two string indices). Common patterns: grid paths, string matching (edit distance, LCS), knapsack. Time: O(m*n), space can often be optimized to O(n).",
        problems: [
          { id: "dsa-p10t2-q1", title: "Unique Paths", difficulty: "Medium", source: "LC 62", url: "https://leetcode.com/problems/unique-paths/" },
          { id: "dsa-p10t2-q2", title: "Longest Common Subsequence", difficulty: "Medium", source: "LC 1143", url: "https://leetcode.com/problems/longest-common-subsequence/" },
          { id: "dsa-p10t2-q3", title: "Edit Distance", difficulty: "Medium", source: "LC 72", url: "https://leetcode.com/problems/edit-distance/" },
          { id: "dsa-p10t2-q4", title: "0/1 Knapsack", difficulty: "Medium", source: "Classic" },
          { id: "dsa-p10t2-q5", title: "Target Sum", difficulty: "Medium", source: "LC 494", url: "https://leetcode.com/problems/target-sum/" },
          { id: "dsa-p10t2-q6", title: "Interleaving String", difficulty: "Medium", source: "LC 97", url: "https://leetcode.com/problems/interleaving-string/" },
          { id: "dsa-p10t2-q7", title: "Distinct Subsequences", difficulty: "Hard", source: "LC 115", url: "https://leetcode.com/problems/distinct-subsequences/" },
          { id: "dsa-p10t2-q8", title: "Burst Balloons", difficulty: "Hard", source: "LC 312", url: "https://leetcode.com/problems/burst-balloons/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase11",
    title: "Greedy Algorithms",
    icon: "Target",
    color: "#087F5B",
    topics: [
      {
        id: "dsa-p11t1",
        title: "Greedy Patterns",
        details:
          "Make locally optimal choices hoping for global optimum. Prove greedy works via exchange argument or greedy stays ahead. Common: interval scheduling, activity selection, Huffman coding. If greedy doesn't work, try DP.",
        problems: [
          { id: "dsa-p11t1-q1", title: "Jump Game", difficulty: "Medium", source: "LC 55", url: "https://leetcode.com/problems/jump-game/" },
          { id: "dsa-p11t1-q2", title: "Jump Game II", difficulty: "Medium", source: "LC 45", url: "https://leetcode.com/problems/jump-game-ii/" },
          { id: "dsa-p11t1-q3", title: "Gas Station", difficulty: "Medium", source: "LC 134", url: "https://leetcode.com/problems/gas-station/" },
          { id: "dsa-p11t1-q4", title: "Hand of Straights", difficulty: "Medium", source: "LC 846", url: "https://leetcode.com/problems/hand-of-straights/" },
          { id: "dsa-p11t1-q5", title: "Merge Intervals", difficulty: "Medium", source: "LC 56", url: "https://leetcode.com/problems/merge-intervals/" },
          { id: "dsa-p11t1-q6", title: "Non-overlapping Intervals", difficulty: "Medium", source: "LC 435", url: "https://leetcode.com/problems/non-overlapping-intervals/" },
          { id: "dsa-p11t1-q7", title: "Meeting Rooms II", difficulty: "Medium", source: "LC 253", url: "https://leetcode.com/problems/meeting-rooms-ii/" },
          { id: "dsa-p11t1-q8", title: "Partition Labels", difficulty: "Medium", source: "LC 763", url: "https://leetcode.com/problems/partition-labels/" },
          { id: "dsa-p11t1-q9", title: "Valid Parenthesis String", difficulty: "Medium", source: "LC 678", url: "https://leetcode.com/problems/valid-parenthesis-string/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase12",
    title: "Tries & Advanced Patterns",
    icon: "Puzzle",
    color: "#862E9C",
    topics: [
      {
        id: "dsa-p12t1",
        title: "Trie (Prefix Tree)",
        details:
          "Tree-like data structure for efficient string prefix operations. Each node represents a character. Insert, search, and startsWith in O(m) where m is word length. Used for: autocomplete, spell check, IP routing, word games.",
        problems: [
          { id: "dsa-p12t1-q1", title: "Implement Trie (Prefix Tree)", difficulty: "Medium", source: "LC 208", url: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
          { id: "dsa-p12t1-q2", title: "Design Add and Search Words Data Structure", difficulty: "Medium", source: "LC 211", url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/" },
          { id: "dsa-p12t1-q3", title: "Word Search II", difficulty: "Hard", source: "LC 212", url: "https://leetcode.com/problems/word-search-ii/" },
          { id: "dsa-p12t1-q4", title: "Replace Words", difficulty: "Medium", source: "LC 648", url: "https://leetcode.com/problems/replace-words/" },
          { id: "dsa-p12t1-q5", title: "Map Sum Pairs", difficulty: "Medium", source: "LC 677", url: "https://leetcode.com/problems/map-sum-pairs/" },
        ],
      },
      {
        id: "dsa-p12t2",
        title: "Intervals",
        details:
          "Sort by start time. Merge overlapping, insert new intervals, find gaps. Sweep line algorithm for counting overlapping intervals. Calendar/scheduling problems. Key insight: after sorting, problems become linear scans.",
        problems: [
          { id: "dsa-p12t2-q1", title: "Merge Intervals", difficulty: "Medium", source: "LC 56", url: "https://leetcode.com/problems/merge-intervals/" },
          { id: "dsa-p12t2-q2", title: "Insert Interval", difficulty: "Medium", source: "LC 57", url: "https://leetcode.com/problems/insert-interval/" },
          { id: "dsa-p12t2-q3", title: "Non-overlapping Intervals", difficulty: "Medium", source: "LC 435", url: "https://leetcode.com/problems/non-overlapping-intervals/" },
          { id: "dsa-p12t2-q4", title: "Meeting Rooms", difficulty: "Easy", source: "LC 252", url: "https://leetcode.com/problems/meeting-rooms/" },
          { id: "dsa-p12t2-q5", title: "Meeting Rooms II", difficulty: "Medium", source: "LC 253", url: "https://leetcode.com/problems/meeting-rooms-ii/" },
          { id: "dsa-p12t2-q6", title: "Minimum Number of Arrows to Burst Balloons", difficulty: "Medium", source: "LC 452", url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase13",
    title: "Math & Geometry",
    icon: "Calculator",
    color: "#E67700",
    topics: [
      {
        id: "dsa-p13t1",
        title: "Basic Math",
        details:
          "Fundamental math operations for coding interviews. Modular arithmetic, integer overflow handling, GCD/LCM using Euclidean algorithm. Digit manipulation: extracting digits, reversing numbers, palindrome checks. Prime number detection and Sieve of Eratosthenes.",
        problems: [
          { id: "dsa-p13t1-q1", title: "Palindrome Number", difficulty: "Easy", source: "LC 9", url: "https://leetcode.com/problems/palindrome-number/" },
          { id: "dsa-p13t1-q2", title: "Reverse Integer", difficulty: "Medium", source: "LC 7", url: "https://leetcode.com/problems/reverse-integer/" },
          { id: "dsa-p13t1-q3", title: "Power of Three", difficulty: "Easy", source: "LC 326", url: "https://leetcode.com/problems/power-of-three/" },
          { id: "dsa-p13t1-q4", title: "Happy Number", difficulty: "Easy", source: "LC 202", url: "https://leetcode.com/problems/happy-number/" },
          { id: "dsa-p13t1-q5", title: "Plus One", difficulty: "Easy", source: "LC 66", url: "https://leetcode.com/problems/plus-one/" },
          { id: "dsa-p13t1-q6", title: "Factorial Trailing Zeroes", difficulty: "Medium", source: "LC 172", url: "https://leetcode.com/problems/factorial-trailing-zeroes/" },
        ],
      },
      {
        id: "dsa-p13t2",
        title: "Geometry",
        details:
          "Coordinate geometry and matrix operations. Rotating matrices (90/180/270 degrees), spiral traversal, detecting overlapping rectangles. Distance calculations, slope comparisons for collinear points. Set matrix zeroes, transpose operations.",
        problems: [
          { id: "dsa-p13t2-q1", title: "Rotate Image", difficulty: "Medium", source: "LC 48", url: "https://leetcode.com/problems/rotate-image/" },
          { id: "dsa-p13t2-q2", title: "Spiral Matrix", difficulty: "Medium", source: "LC 54", url: "https://leetcode.com/problems/spiral-matrix/" },
          { id: "dsa-p13t2-q3", title: "Set Matrix Zeroes", difficulty: "Medium", source: "LC 73", url: "https://leetcode.com/problems/set-matrix-zeroes/" },
          { id: "dsa-p13t2-q4", title: "Max Points on a Line", difficulty: "Hard", source: "LC 149", url: "https://leetcode.com/problems/max-points-on-a-line/" },
          { id: "dsa-p13t2-q5", title: "Rectangle Overlap", difficulty: "Easy", source: "LC 836", url: "https://leetcode.com/problems/rectangle-overlap/" },
        ],
      },
      {
        id: "dsa-p13t3",
        title: "Random & Probability",
        details:
          "Reservoir sampling for random selection from streams. Fisher-Yates shuffle for uniform random permutations. Rejection sampling, weighted random selection. Randomized algorithms for optimization. Probability-based problems like Rand7 from Rand10.",
        problems: [
          { id: "dsa-p13t3-q1", title: "Shuffle an Array", difficulty: "Medium", source: "LC 384", url: "https://leetcode.com/problems/shuffle-an-array/" },
          { id: "dsa-p13t3-q2", title: "Random Pick with Weight", difficulty: "Medium", source: "LC 528", url: "https://leetcode.com/problems/random-pick-with-weight/" },
          { id: "dsa-p13t3-q3", title: "Linked List Random Node", difficulty: "Medium", source: "LC 382", url: "https://leetcode.com/problems/linked-list-random-node/" },
          { id: "dsa-p13t3-q4", title: "Implement Rand10() Using Rand7()", difficulty: "Medium", source: "LC 470", url: "https://leetcode.com/problems/implement-rand10-using-rand7/" },
          { id: "dsa-p13t3-q5", title: "Random Pick Index", difficulty: "Medium", source: "LC 398", url: "https://leetcode.com/problems/random-pick-index/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase14",
    title: "Sorting Algorithms",
    icon: "ArrowUpDown",
    color: "#0891B2",
    topics: [
      {
        id: "dsa-p14t1",
        title: "Basic Sorting",
        details:
          "Fundamental sorting algorithms: Bubble Sort, Selection Sort, Insertion Sort. Time complexities: O(n²) average/worst case. Insertion sort is efficient for small/nearly sorted arrays. Understanding these builds intuition for more advanced algorithms.",
        problems: [
          { id: "dsa-p14t1-q1", title: "Sort an Array", difficulty: "Medium", source: "LC 912", url: "https://leetcode.com/problems/sort-an-array/" },
          { id: "dsa-p14t1-q2", title: "Sort Colors (Dutch National Flag)", difficulty: "Medium", source: "LC 75", url: "https://leetcode.com/problems/sort-colors/" },
          { id: "dsa-p14t1-q3", title: "Insertion Sort List", difficulty: "Medium", source: "LC 147", url: "https://leetcode.com/problems/insertion-sort-list/" },
        ],
      },
      {
        id: "dsa-p14t2",
        title: "Merge Sort & Quick Sort",
        details:
          "Divide and conquer sorting. Merge Sort: O(n log n) stable, uses extra space. Quick Sort: O(n log n) average, O(n²) worst, in-place. Partitioning is key for Quick Sort. Merge sort is preferred for linked lists.",
        problems: [
          { id: "dsa-p14t2-q1", title: "Sort an Array", difficulty: "Medium", source: "LC 912", url: "https://leetcode.com/problems/sort-an-array/" },
          { id: "dsa-p14t2-q2", title: "Kth Largest Element in an Array", difficulty: "Medium", source: "LC 215", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
          { id: "dsa-p14t2-q3", title: "Sort List", difficulty: "Medium", source: "LC 148", url: "https://leetcode.com/problems/sort-list/" },
          { id: "dsa-p14t2-q4", title: "Largest Number", difficulty: "Medium", source: "LC 179", url: "https://leetcode.com/problems/largest-number/" },
        ],
      },
      {
        id: "dsa-p14t3",
        title: "Heap Sort & Special Sorts",
        details:
          "Heap Sort: O(n log n) in-place using heap data structure. Counting Sort: O(n + k) for integers in range. Radix Sort: O(d × n) for integers. Bucket Sort: O(n + k) average. These are non-comparison sorts with linear time for specific data.",
        problems: [
          { id: "dsa-p14t3-q1", title: "Sort an Array", difficulty: "Medium", source: "LC 912", url: "https://leetcode.com/problems/sort-an-array/" },
          { id: "dsa-p14t3-q2", title: "Maximum Gap", difficulty: "Hard", source: "LC 164", url: "https://leetcode.com/problems/maximum-gap/" },
          { id: "dsa-p14t3-q3", title: "Wiggle Sort II", difficulty: "Medium", source: "LC 324", url: "https://leetcode.com/problems/wiggle-sort-ii/" },
        ],
      },
      {
        id: "dsa-p14t4",
        title: "Custom Sorting",
        details:
          "Sorting with custom comparators. Sort by multiple criteria, sort strings, sort by frequency. Use comparator functions or transform keys. Key insight: sorting is often a preprocessing step for other algorithms.",
        problems: [
          { id: "dsa-p14t4-q1", title: "Relative Sort Array", difficulty: "Easy", source: "LC 1122", url: "https://leetcode.com/problems/relative-sort-array/" },
          { id: "dsa-p14t4-q2", title: "Sort Array by Increasing Frequency", difficulty: "Easy", source: "LC 1636", url: "https://leetcode.com/problems/sort-array-by-increasing-frequency/" },
          { id: "dsa-p14t4-q3", title: "Sort Characters By Frequency", difficulty: "Medium", source: "LC 451", url: "https://leetcode.com/problems/sort-characters-by-frequency/" },
          { id: "dsa-p14t4-q4", title: "Custom Sort String", difficulty: "Medium", source: "LC 791", url: "https://leetcode.com/problems/custom-sort-string/" },
          { id: "dsa-p14t4-q5", title: "Reorder Data in Log Files", difficulty: "Medium", source: "LC 937", url: "https://leetcode.com/problems/reorder-data-in-log-files/" },
        ],
      },
    ],
  },
  {
    id: "dsa-phase15",
    title: "Bit Manipulation",
    icon: "Cpu",
    color: "#DC2626",
    topics: [
      {
        id: "dsa-p15t1",
        title: "Basic Bit Operations",
        details:
          "AND, OR, XOR, NOT, left/right shift. XOR properties: a^a=0, a^0=a. Bit masking for subsets. Brian Kernighan's algorithm for counting set bits. Powers of 2 checks. Space-efficient flags and states.",
        problems: [
          { id: "dsa-p15t1-q1", title: "Single Number", difficulty: "Easy", source: "LC 136", url: "https://leetcode.com/problems/single-number/" },
          { id: "dsa-p15t1-q2", title: "Number of 1 Bits", difficulty: "Easy", source: "LC 191", url: "https://leetcode.com/problems/number-of-1-bits/" },
          { id: "dsa-p15t1-q3", title: "Counting Bits", difficulty: "Easy", source: "LC 338", url: "https://leetcode.com/problems/counting-bits/" },
          { id: "dsa-p15t1-q4", title: "Missing Number", difficulty: "Easy", source: "LC 268", url: "https://leetcode.com/problems/missing-number/" },
          { id: "dsa-p15t1-q5", title: "Reverse Bits", difficulty: "Easy", source: "LC 190", url: "https://leetcode.com/problems/reverse-bits/" },
          { id: "dsa-p15t1-q6", title: "Sum of Two Integers", difficulty: "Medium", source: "LC 371", url: "https://leetcode.com/problems/sum-of-two-integers/" },
        ],
      },
      {
        id: "dsa-p15t2",
        title: "Bit Tricks & Patterns",
        details:
          "Advanced bit manipulation patterns. Finding single element in array where others appear twice/thrice. Gray code, Hamming distance. Bit DP for subset problems. Using bits to represent state in DP.",
        problems: [
          { id: "dsa-p15t2-q1", title: "Single Number II", difficulty: "Medium", source: "LC 137", url: "https://leetcode.com/problems/single-number-ii/" },
          { id: "dsa-p15t2-q2", title: "Single Number III", difficulty: "Medium", source: "LC 260", url: "https://leetcode.com/problems/single-number-iii/" },
          { id: "dsa-p15t2-q3", title: "Hamming Distance", difficulty: "Easy", source: "LC 461", url: "https://leetcode.com/problems/hamming-distance/" },
          { id: "dsa-p15t2-q4", title: "Total Hamming Distance", difficulty: "Medium", source: "LC 477", url: "https://leetcode.com/problems/total-hamming-distance/" },
          { id: "dsa-p15t2-q5", title: "Gray Code", difficulty: "Medium", source: "LC 89", url: "https://leetcode.com/problems/gray-code/" },
        ],
      },
      {
        id: "dsa-p15t3",
        title: "Bit DP & Subsets",
        details:
          "Using bits to represent subsets. Bitmask DP for problems with small input sizes. Generate all subsets using bit manipulation. Bit tricks for optimization problems.",
        problems: [
          { id: "dsa-p15t3-q1", title: "Subsets", difficulty: "Medium", source: "LC 78", url: "https://leetcode.com/problems/subsets/" },
          { id: "dsa-p15t3-q2", title: "Subsets II", difficulty: "Medium", source: "LC 90", url: "https://leetcode.com/problems/subsets-ii/" },
          { id: "dsa-p15t3-q3", title: "Partition Equal Subset Sum", difficulty: "Medium", source: "LC 416", url: "https://leetcode.com/problems/partition-equal-subset-sum/" },
          { id: "dsa-p15t3-q4", title: "Smallest Sufficient Team", difficulty: "Hard", source: "LC 1125", url: "https://leetcode.com/problems/smallest-sufficient-team/" },
        ],
      },
    ],
  },
];

