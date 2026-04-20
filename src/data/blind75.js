export const BLIND75_PHASES = [
  {
    id: "b75-arrays",
    title: "Arrays & Hashing",
    icon: "LayoutList",
    color: "#E8590C",
    topics: [
      {
        id: "b75-arrays-t1",
        title: "Array Fundamentals",
        details: "Core array problems testing hashing, sorting, and clever indexing. These are the most commonly asked questions in FAANG interviews and form the foundation of problem-solving.",
        problems: [
          { id: "b75-a1", title: "Two Sum", difficulty: "Easy", source: "LC 1", url: "https://leetcode.com/problems/two-sum/" },
          { id: "b75-a2", title: "Contains Duplicate", difficulty: "Easy", source: "LC 217", url: "https://leetcode.com/problems/contains-duplicate/" },
          { id: "b75-a3", title: "Valid Anagram", difficulty: "Easy", source: "LC 242", url: "https://leetcode.com/problems/valid-anagram/" },
          { id: "b75-a4", title: "Group Anagrams", difficulty: "Medium", source: "LC 49", url: "https://leetcode.com/problems/group-anagrams/" },
          { id: "b75-a5", title: "Top K Frequent Elements", difficulty: "Medium", source: "LC 347", url: "https://leetcode.com/problems/top-k-frequent-elements/" },
          { id: "b75-a6", title: "Product of Array Except Self", difficulty: "Medium", source: "LC 238", url: "https://leetcode.com/problems/product-of-array-except-self/" },
          { id: "b75-a7", title: "Encode and Decode Strings", difficulty: "Medium", source: "LC 271", url: "https://leetcode.com/problems/encode-and-decode-strings/" },
          { id: "b75-a8", title: "Longest Consecutive Sequence", difficulty: "Medium", source: "LC 128", url: "https://leetcode.com/problems/longest-consecutive-sequence/" },
        ],
      },
    ],
  },
  {
    id: "b75-twoptr",
    title: "Two Pointers",
    icon: "GitFork",
    color: "#1971C2",
    topics: [
      {
        id: "b75-twoptr-t1",
        title: "Two Pointer Techniques",
        details: "Problems that use two pointers moving in opposite directions or same direction. Key pattern for sorted arrays and linked lists.",
        problems: [
          { id: "b75-tp1", title: "Valid Palindrome", difficulty: "Easy", source: "LC 125", url: "https://leetcode.com/problems/valid-palindrome/" },
          { id: "b75-tp2", title: "3Sum", difficulty: "Medium", source: "LC 15", url: "https://leetcode.com/problems/3sum/" },
          { id: "b75-tp3", title: "Container With Most Water", difficulty: "Medium", source: "LC 11", url: "https://leetcode.com/problems/container-with-most-water/" },
        ],
      },
    ],
  },
  {
    id: "b75-sliding",
    title: "Sliding Window",
    icon: "Rows3",
    color: "#2B8A3E",
    topics: [
      {
        id: "b75-sliding-t1",
        title: "Window Techniques",
        details: "Maintain a dynamic window over a sequence. Expand right, shrink left based on constraints. Fixed vs variable window size.",
        problems: [
          { id: "b75-sw1", title: "Best Time to Buy and Sell Stock", difficulty: "Easy", source: "LC 121", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
          { id: "b75-sw2", title: "Longest Substring Without Repeating Characters", difficulty: "Medium", source: "LC 3", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
          { id: "b75-sw3", title: "Longest Repeating Character Replacement", difficulty: "Medium", source: "LC 424", url: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
          { id: "b75-sw4", title: "Minimum Window Substring", difficulty: "Hard", source: "LC 76", url: "https://leetcode.com/problems/minimum-window-substring/" },
        ],
      },
    ],
  },
  {
    id: "b75-stack",
    title: "Stack",
    icon: "Layers",
    color: "#862E9C",
    topics: [
      {
        id: "b75-stack-t1",
        title: "Stack Problems",
        details: "LIFO data structure for matching brackets, monotonic sequences, and expression evaluation. Key insight: use stack to track 'pending' operations.",
        problems: [
          { id: "b75-st1", title: "Valid Parentheses", difficulty: "Easy", source: "LC 20", url: "https://leetcode.com/problems/valid-parentheses/" },
        ],
      },
    ],
  },
  {
    id: "b75-bsearch",
    title: "Binary Search",
    icon: "Search",
    color: "#C2255C",
    topics: [
      {
        id: "b75-bsearch-t1",
        title: "Binary Search Patterns",
        details: "Divide search space in half each iteration. Works on sorted arrays and monotonic functions. Variants: find first/last occurrence, search rotated array.",
        problems: [
          { id: "b75-bs1", title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", source: "LC 153", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
          { id: "b75-bs2", title: "Search in Rotated Sorted Array", difficulty: "Medium", source: "LC 33", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
        ],
      },
    ],
  },
  {
    id: "b75-linkedlist",
    title: "Linked List",
    icon: "Link",
    color: "#E67700",
    topics: [
      {
        id: "b75-ll-t1",
        title: "Linked List Operations",
        details: "Pointer manipulation, reversal, cycle detection, merge operations. Use dummy head node for cleaner code. Fast/slow pointer for cycle and middle finding.",
        problems: [
          { id: "b75-ll1", title: "Reverse Linked List", difficulty: "Easy", source: "LC 206", url: "https://leetcode.com/problems/reverse-linked-list/" },
          { id: "b75-ll2", title: "Merge Two Sorted Lists", difficulty: "Easy", source: "LC 21", url: "https://leetcode.com/problems/merge-two-sorted-lists/" },
          { id: "b75-ll3", title: "Linked List Cycle", difficulty: "Easy", source: "LC 141", url: "https://leetcode.com/problems/linked-list-cycle/" },
          { id: "b75-ll4", title: "Reorder List", difficulty: "Medium", source: "LC 143", url: "https://leetcode.com/problems/reorder-list/" },
          { id: "b75-ll5", title: "Remove Nth Node From End of List", difficulty: "Medium", source: "LC 19", url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
          { id: "b75-ll6", title: "Merge K Sorted Lists", difficulty: "Hard", source: "LC 23", url: "https://leetcode.com/problems/merge-k-sorted-lists/" },
        ],
      },
    ],
  },
  {
    id: "b75-trees",
    title: "Trees",
    icon: "GitFork",
    color: "#0B7285",
    topics: [
      {
        id: "b75-trees-t1",
        title: "Binary Tree Fundamentals",
        details: "Traversals (inorder, preorder, postorder, level-order), recursion, DFS/BFS on trees. Most tree problems follow a recursive pattern: process root, recurse left, recurse right.",
        problems: [
          { id: "b75-tr1", title: "Invert Binary Tree", difficulty: "Easy", source: "LC 226", url: "https://leetcode.com/problems/invert-binary-tree/" },
          { id: "b75-tr2", title: "Maximum Depth of Binary Tree", difficulty: "Easy", source: "LC 104", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
          { id: "b75-tr3", title: "Same Tree", difficulty: "Easy", source: "LC 100", url: "https://leetcode.com/problems/same-tree/" },
          { id: "b75-tr4", title: "Subtree of Another Tree", difficulty: "Easy", source: "LC 572", url: "https://leetcode.com/problems/subtree-of-another-tree/" },
          { id: "b75-tr5", title: "Lowest Common Ancestor of a BST", difficulty: "Medium", source: "LC 235", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
          { id: "b75-tr6", title: "Binary Tree Level Order Traversal", difficulty: "Medium", source: "LC 102", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
          { id: "b75-tr7", title: "Validate Binary Search Tree", difficulty: "Medium", source: "LC 98", url: "https://leetcode.com/problems/validate-binary-search-tree/" },
          { id: "b75-tr8", title: "Kth Smallest Element in a BST", difficulty: "Medium", source: "LC 230", url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
          { id: "b75-tr9", title: "Construct Binary Tree from Preorder and Inorder Traversal", difficulty: "Medium", source: "LC 105", url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" },
          { id: "b75-tr10", title: "Binary Tree Maximum Path Sum", difficulty: "Hard", source: "LC 124", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
          { id: "b75-tr11", title: "Serialize and Deserialize Binary Tree", difficulty: "Hard", source: "LC 297", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },
        ],
      },
    ],
  },
  {
    id: "b75-tries",
    title: "Tries",
    icon: "Network",
    color: "#5C940D",
    topics: [
      {
        id: "b75-tries-t1",
        title: "Trie Data Structure",
        details: "Prefix tree for efficient string storage and lookup. Each node represents a character. Used for autocomplete, spell checking, and word games.",
        problems: [
          { id: "b75-tri1", title: "Implement Trie (Prefix Tree)", difficulty: "Medium", source: "LC 208", url: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
          { id: "b75-tri2", title: "Design Add and Search Words Data Structure", difficulty: "Medium", source: "LC 211", url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/" },
          { id: "b75-tri3", title: "Word Search II", difficulty: "Hard", source: "LC 212", url: "https://leetcode.com/problems/word-search-ii/" },
        ],
      },
    ],
  },
  {
    id: "b75-heap",
    title: "Heap / Priority Queue",
    icon: "Mountain",
    color: "#D6336C",
    topics: [
      {
        id: "b75-heap-t1",
        title: "Heap Problems",
        details: "Min/max heap for maintaining sorted access to extremes. Used for top-K problems, merge K streams, and scheduling. Python: heapq, Java: PriorityQueue.",
        problems: [
          { id: "b75-hp1", title: "Find Median from Data Stream", difficulty: "Hard", source: "LC 295", url: "https://leetcode.com/problems/find-median-from-data-stream/" },
        ],
      },
    ],
  },
  {
    id: "b75-backtrack",
    title: "Backtracking",
    icon: "RotateCcw",
    color: "#9C36B5",
    topics: [
      {
        id: "b75-bt-t1",
        title: "Backtracking Patterns",
        details: "Explore all possibilities by making choices, then undoing them. Decision tree model. Used for combinations, permutations, subsets, and constraint satisfaction.",
        problems: [
          { id: "b75-bt1", title: "Combination Sum", difficulty: "Medium", source: "LC 39", url: "https://leetcode.com/problems/combination-sum/" },
          { id: "b75-bt2", title: "Word Search", difficulty: "Medium", source: "LC 79", url: "https://leetcode.com/problems/word-search/" },
        ],
      },
    ],
  },
  {
    id: "b75-graphs",
    title: "Graphs",
    icon: "Waypoints",
    color: "#1098AD",
    topics: [
      {
        id: "b75-graph-t1",
        title: "Graph Traversal & Algorithms",
        details: "BFS for shortest path (unweighted), DFS for connectivity/cycles. Topological sort for DAGs. Union-Find for connected components. Adjacency list vs matrix representation.",
        problems: [
          { id: "b75-g1", title: "Number of Islands", difficulty: "Medium", source: "LC 200", url: "https://leetcode.com/problems/number-of-islands/" },
          { id: "b75-g2", title: "Clone Graph", difficulty: "Medium", source: "LC 133", url: "https://leetcode.com/problems/clone-graph/" },
          { id: "b75-g3", title: "Pacific Atlantic Water Flow", difficulty: "Medium", source: "LC 417", url: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
          { id: "b75-g4", title: "Course Schedule", difficulty: "Medium", source: "LC 207", url: "https://leetcode.com/problems/course-schedule/" },
          { id: "b75-g5", title: "Number of Connected Components in an Undirected Graph", difficulty: "Medium", source: "LC 323", url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/" },
          { id: "b75-g6", title: "Graph Valid Tree", difficulty: "Medium", source: "LC 261", url: "https://leetcode.com/problems/graph-valid-tree/" },
        ],
      },
    ],
  },
  {
    id: "b75-dp1d",
    title: "1-D Dynamic Programming",
    icon: "Rows3",
    color: "#E03131",
    topics: [
      {
        id: "b75-dp1d-t1",
        title: "1-D DP Problems",
        details: "Build solutions from smaller subproblems. dp[i] depends on previous states. Common patterns: climbing stairs, house robber, coin change. Bottom-up (tabulation) vs top-down (memoization).",
        problems: [
          { id: "b75-dp1", title: "Climbing Stairs", difficulty: "Easy", source: "LC 70", url: "https://leetcode.com/problems/climbing-stairs/" },
          { id: "b75-dp2", title: "House Robber", difficulty: "Medium", source: "LC 198", url: "https://leetcode.com/problems/house-robber/" },
          { id: "b75-dp3", title: "House Robber II", difficulty: "Medium", source: "LC 213", url: "https://leetcode.com/problems/house-robber-ii/" },
          { id: "b75-dp4", title: "Longest Palindromic Substring", difficulty: "Medium", source: "LC 5", url: "https://leetcode.com/problems/longest-palindromic-substring/" },
          { id: "b75-dp5", title: "Palindromic Substrings", difficulty: "Medium", source: "LC 647", url: "https://leetcode.com/problems/palindromic-substrings/" },
          { id: "b75-dp6", title: "Decode Ways", difficulty: "Medium", source: "LC 91", url: "https://leetcode.com/problems/decode-ways/" },
          { id: "b75-dp7", title: "Coin Change", difficulty: "Medium", source: "LC 322", url: "https://leetcode.com/problems/coin-change/" },
          { id: "b75-dp8", title: "Maximum Product Subarray", difficulty: "Medium", source: "LC 152", url: "https://leetcode.com/problems/maximum-product-subarray/" },
          { id: "b75-dp9", title: "Word Break", difficulty: "Medium", source: "LC 139", url: "https://leetcode.com/problems/word-break/" },
          { id: "b75-dp10", title: "Longest Increasing Subsequence", difficulty: "Medium", source: "LC 300", url: "https://leetcode.com/problems/longest-increasing-subsequence/" },
        ],
      },
    ],
  },
  {
    id: "b75-dp2d",
    title: "2-D Dynamic Programming",
    icon: "Database",
    color: "#F76707",
    topics: [
      {
        id: "b75-dp2d-t1",
        title: "2-D DP Problems",
        details: "dp[i][j] depends on multiple dimensions. Grid traversal, string matching, knapsack variants. Common pattern: fill a 2D table row by row or diagonally.",
        problems: [
          { id: "b75-2dp1", title: "Unique Paths", difficulty: "Medium", source: "LC 62", url: "https://leetcode.com/problems/unique-paths/" },
          { id: "b75-2dp2", title: "Longest Common Subsequence", difficulty: "Medium", source: "LC 1143", url: "https://leetcode.com/problems/longest-common-subsequence/" },
        ],
      },
    ],
  },
  {
    id: "b75-greedy",
    title: "Greedy",
    icon: "Target",
    color: "#37B24D",
    topics: [
      {
        id: "b75-greedy-t1",
        title: "Greedy Algorithms",
        details: "Make locally optimal choices at each step. Works when local optima lead to global optima. Prove greedy choice property + optimal substructure.",
        problems: [
          { id: "b75-gr1", title: "Maximum Subarray", difficulty: "Medium", source: "LC 53", url: "https://leetcode.com/problems/maximum-subarray/" },
          { id: "b75-gr2", title: "Jump Game", difficulty: "Medium", source: "LC 55", url: "https://leetcode.com/problems/jump-game/" },
        ],
      },
    ],
  },
  {
    id: "b75-intervals",
    title: "Intervals",
    icon: "Rows3",
    color: "#4263EB",
    topics: [
      {
        id: "b75-intv-t1",
        title: "Interval Problems",
        details: "Sort by start/end time, then process. Merge overlapping, insert new intervals, find gaps. Key trick: sort then iterate while tracking current end.",
        problems: [
          { id: "b75-iv1", title: "Insert Interval", difficulty: "Medium", source: "LC 57", url: "https://leetcode.com/problems/insert-interval/" },
          { id: "b75-iv2", title: "Merge Intervals", difficulty: "Medium", source: "LC 56", url: "https://leetcode.com/problems/merge-intervals/" },
          { id: "b75-iv3", title: "Non-overlapping Intervals", difficulty: "Medium", source: "LC 435", url: "https://leetcode.com/problems/non-overlapping-intervals/" },
          { id: "b75-iv4", title: "Meeting Rooms", difficulty: "Easy", source: "LC 252", url: "https://leetcode.com/problems/meeting-rooms/" },
          { id: "b75-iv5", title: "Meeting Rooms II", difficulty: "Medium", source: "LC 253", url: "https://leetcode.com/problems/meeting-rooms-ii/" },
        ],
      },
    ],
  },
  {
    id: "b75-math",
    title: "Math & Geometry",
    icon: "Puzzle",
    color: "#AE3EC9",
    topics: [
      {
        id: "b75-math-t1",
        title: "Math & Bit Manipulation",
        details: "Number theory, matrix operations, bit manipulation tricks. XOR for finding unique elements, bit shifts for multiplication/division, modular arithmetic.",
        problems: [
          { id: "b75-m1", title: "Rotate Image", difficulty: "Medium", source: "LC 48", url: "https://leetcode.com/problems/rotate-image/" },
          { id: "b75-m2", title: "Spiral Matrix", difficulty: "Medium", source: "LC 54", url: "https://leetcode.com/problems/spiral-matrix/" },
          { id: "b75-m3", title: "Set Matrix Zeroes", difficulty: "Medium", source: "LC 73", url: "https://leetcode.com/problems/set-matrix-zeroes/" },
          { id: "b75-m4", title: "Number of 1 Bits", difficulty: "Easy", source: "LC 191", url: "https://leetcode.com/problems/number-of-1-bits/" },
          { id: "b75-m5", title: "Counting Bits", difficulty: "Easy", source: "LC 338", url: "https://leetcode.com/problems/counting-bits/" },
          { id: "b75-m6", title: "Reverse Bits", difficulty: "Easy", source: "LC 190", url: "https://leetcode.com/problems/reverse-bits/" },
          { id: "b75-m7", title: "Missing Number", difficulty: "Easy", source: "LC 268", url: "https://leetcode.com/problems/missing-number/" },
          { id: "b75-m8", title: "Sum of Two Integers", difficulty: "Medium", source: "LC 371", url: "https://leetcode.com/problems/sum-of-two-integers/" },
        ],
      },
    ],
  },
];
