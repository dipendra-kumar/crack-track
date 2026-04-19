export const SYSTEM_DESIGN_PHASES = [
  {
    id: "phase1",
    title: "Fundamentals",
    icon: "Layers",
    color: "#E8590C",
    topics: [
      {
        id: "p1t1",
        title: "Networking Basics",
        details:
          "HTTP/HTTPS request lifecycle, TCP vs UDP, DNS resolution, IP addressing, ports, sockets. Understand how a request travels from browser \u2192 DNS \u2192 CDN/Load Balancer \u2192 Server \u2192 Database and back.",
      },
      {
        id: "p1t2",
        title: "REST API Design",
        details:
          "HTTP methods (GET, POST, PUT, PATCH, DELETE), status codes (2xx, 4xx, 5xx), idempotency, versioning, pagination, HATEOAS. Design clean resource-based URLs.",
      },
      {
        id: "p1t3",
        title: "Relational Databases",
        details:
          "PostgreSQL/MySQL fundamentals. ACID properties (Atomicity, Consistency, Isolation, Durability). Normalization (1NF \u2192 3NF \u2192 BCNF). Indexing (B-Tree, Hash). Joins, transactions, isolation levels.",
      },
      {
        id: "p1t4",
        title: "NoSQL Databases",
        details:
          "Key-Value (Redis, DynamoDB), Document (MongoDB), Wide-Column (Cassandra, HBase), Graph (Neo4j). Understand when to pick each type. Schema flexibility vs query complexity tradeoffs.",
      },
      {
        id: "p1t5",
        title: "OS Concepts for Systems",
        details:
          "Threads vs processes, concurrency vs parallelism, context switching, memory hierarchy (L1/L2 cache \u2192 RAM \u2192 Disk), disk I/O (sequential vs random), virtual memory, file descriptors.",
      },
    ],
  },
  {
    id: "phase2",
    title: "Core System Design Concepts",
    icon: "Settings",
    color: "#1971C2",
    topics: [
      {
        id: "p2t1",
        title: "Scalability",
        details:
          "Vertical scaling (bigger machine) vs Horizontal scaling (more machines). Stateless services (easy to scale) vs Stateful services (need sticky sessions or external state). Understand scaling bottlenecks.",
      },
      {
        id: "p2t2",
        title: "Load Balancing",
        details:
          "Algorithms: Round Robin, Weighted Round Robin, Least Connections, IP Hash, Consistent Hashing. L4 (transport) vs L7 (application) load balancers. Health checks. Tools: Nginx, HAProxy, AWS ALB/NLB.",
      },
      {
        id: "p2t3",
        title: "Caching",
        details:
          "Cache-aside (Lazy loading), Write-through, Write-back, Write-around strategies. Eviction: LRU, LFU, TTL. Tools: Redis, Memcached. Cache invalidation is hard \u2014 understand thundering herd, cache stampede, and cold start.",
      },
      {
        id: "p2t4",
        title: "Message Queues & Async Processing",
        details:
          "Point-to-point vs Pub/Sub models. At-least-once, at-most-once, exactly-once delivery. Dead letter queues. Backpressure handling. Tools: Kafka (log-based), RabbitMQ (traditional), SQS (managed). Use cases: order processing, notifications, ETL.",
      },
      {
        id: "p2t5",
        title: "CDNs (Content Delivery Networks)",
        details:
          "Push CDN (you upload assets) vs Pull CDN (CDN fetches on first request). Edge caching, cache headers (Cache-Control, ETag). Tools: Cloudflare, CloudFront, Akamai. Critical for static assets, media, and global latency reduction.",
      },
      {
        id: "p2t6",
        title: "Proxies",
        details:
          "Forward Proxy (client-side, e.g. VPN) vs Reverse Proxy (server-side, e.g. Nginx). Use cases: SSL termination, compression, rate limiting, A/B testing. API Gateway as a specialized reverse proxy.",
      },
    ],
  },
  {
    id: "phase3",
    title: "Data & Storage Deep Dive",
    icon: "Database",
    color: "#2F9E44",
    topics: [
      {
        id: "p3t1",
        title: "Database Sharding",
        details:
          "Range-based sharding (by date, ID range) vs Hash-based sharding (hash of key). Directory-based sharding. Challenges: cross-shard queries, rebalancing, hotspots. Shard key selection is critical \u2014 get it wrong and you'll have uneven load.",
      },
      {
        id: "p3t2",
        title: "Database Replication",
        details:
          "Leader-Follower (reads from replicas, writes to leader) vs Leader-Leader (multi-master). Synchronous vs Asynchronous replication. Replication lag and its impact on read-after-write consistency.",
      },
      {
        id: "p3t3",
        title: "CAP Theorem",
        details:
          "In a network partition, you must choose: Consistency (every read gets latest write) or Availability (every request gets a response). CP systems: HBase, MongoDB. AP systems: Cassandra, DynamoDB. In practice, it's about tunable consistency.",
      },
      {
        id: "p3t4",
        title: "Consistent Hashing",
        details:
          "Hash ring concept. Virtual nodes for even distribution. Why it minimizes remapping when nodes join/leave. Used in: distributed caches (Memcached), databases (Cassandra, DynamoDB), load balancers.",
      },
      {
        id: "p3t5",
        title: "Storage Types",
        details:
          "Block storage (EBS \u2014 low latency, for databases). Object storage (S3 \u2014 unlimited scale, for media/backups). File storage (EFS/NFS \u2014 shared filesystem). Choose based on access pattern, latency, and cost.",
      },
      {
        id: "p3t6",
        title: "Specialized Databases",
        details:
          "Time-series: InfluxDB, TimescaleDB (metrics, IoT). Search: Elasticsearch (full-text search, logging). Graph: Neo4j (social networks, recommendations). Vector: Pinecone, pgvector (AI/ML embeddings).",
      },
    ],
  },
  {
    id: "phase4",
    title: "Distributed Systems",
    icon: "Network",
    color: "#7048E8",
    topics: [
      {
        id: "p4t1",
        title: "Consensus Algorithms",
        details:
          "Raft: leader election, log replication, safety. Understand at a high level how nodes agree on state. Paxos (theoretical foundation). Used in: etcd (Raft), ZooKeeper (ZAB). Interview depth: explain Raft clearly.",
      },
      {
        id: "p4t2",
        title: "Consistency Models",
        details:
          "Strong consistency: reads always see latest write (expensive). Eventual consistency: reads may be stale but converge (cheap, scalable). Causal consistency: respects cause-effect ordering. Linearizability vs Serializability.",
      },
      {
        id: "p4t3",
        title: "Fault Tolerance Patterns",
        details:
          "Circuit breaker (stop cascading failures). Retry with exponential backoff + jitter. Bulkhead (isolate failures). Failover (active-passive, active-active). Graceful degradation. Chaos engineering mindset: design for failure, not perfection.",
      },
      {
        id: "p4t4",
        title: "Rate Limiting",
        details:
          "Algorithms: Token Bucket (smooth bursts), Leaky Bucket (constant rate), Fixed Window, Sliding Window Log, Sliding Window Counter. Implement at API Gateway level. Distributed rate limiting with Redis.",
      },
      {
        id: "p4t5",
        title: "Unique ID Generation",
        details:
          "UUID (128-bit, no coordination, but large). Snowflake ID (Twitter \u2014 timestamp + machine ID + sequence, sortable). ULID (sortable UUID). Database auto-increment (simple but not distributed). Tradeoffs: sortability, size, coordination, uniqueness.",
      },
      {
        id: "p4t6",
        title: "Distributed Locking & Coordination",
        details:
          "Why distributed locks are hard. Redlock algorithm (Redis). ZooKeeper for leader election and config management. Fencing tokens to prevent stale locks. Prefer optimistic concurrency (versioning) over locks when possible.",
      },
    ],
  },
  {
    id: "phase5",
    title: "Architecture Patterns",
    icon: "Building2",
    color: "#E64980",
    topics: [
      {
        id: "p5t1",
        title: "Monolith vs Microservices",
        details:
          "Monolith: simple to deploy, hard to scale independently. Microservices: independent scaling and deployment, but adds network complexity, distributed transactions, and operational overhead. Start monolithic, extract services when you hit clear pain points.",
      },
      {
        id: "p5t2",
        title: "Event-Driven Architecture",
        details:
          "Event Sourcing: store events as source of truth, derive state by replaying. CQRS: separate read and write models for different optimization. Event bus/broker patterns. Benefits: audit trail, temporal queries, loose coupling.",
      },
      {
        id: "p5t3",
        title: "Service Discovery & Communication",
        details:
          "Client-side discovery (Eureka) vs Server-side discovery (AWS ALB). Service mesh (Istio, Linkerd). Sync communication: REST, gRPC (protobuf, HTTP/2, streaming). Async: message queues. Choose gRPC for internal service-to-service, REST for external APIs.",
      },
      {
        id: "p5t4",
        title: "API Gateway Pattern",
        details:
          "Single entry point for all clients. Handles: routing, authentication, rate limiting, request aggregation, protocol translation. Tools: Kong, AWS API Gateway, Nginx. Backend-for-Frontend (BFF) pattern for different clients (mobile vs web).",
      },
      {
        id: "p5t5",
        title: "Saga Pattern & Distributed Transactions",
        details:
          "Choreography (events trigger next steps) vs Orchestration (central coordinator). Compensating transactions for rollback. Why 2PC (two-phase commit) doesn't scale. Example: e-commerce order \u2192 payment \u2192 inventory \u2192 shipping.",
      },
      {
        id: "p5t6",
        title: "Batch vs Stream Processing",
        details:
          "Batch: MapReduce, Apache Spark \u2014 process large datasets periodically. Stream: Kafka Streams, Apache Flink \u2014 process data in real-time as it arrives. Lambda architecture (batch + stream layers). Kappa architecture (stream only).",
      },
    ],
  },
  {
    id: "phase6",
    title: "Practice: Classic Design Problems",
    icon: "FileText",
    color: "#D9480F",
    topics: [
      {
        id: "p6t1",
        title: "Design a URL Shortener (TinyURL)",
        details:
          "Key concepts: hashing/encoding (Base62), collision handling, read-heavy system, caching hot URLs, analytics tracking, TTL/expiry. Scale: billions of URLs, 100:1 read-to-write ratio.",
      },
      {
        id: "p6t2",
        title: "Design a Chat System (WhatsApp)",
        details:
          "Key concepts: WebSocket connections, message delivery guarantees, online/offline status, message storage, end-to-end encryption, group chat fan-out, push notifications, read receipts.",
      },
      {
        id: "p6t3",
        title: "Design a News Feed (Twitter/Facebook)",
        details:
          "Key concepts: Fan-out on write vs Fan-out on read, timeline generation, ranking algorithms, celebrity problem (high-follower users), caching feed, mixed media support.",
      },
      {
        id: "p6t4",
        title: "Design Video Streaming (YouTube/Netflix)",
        details:
          "Key concepts: video transcoding pipeline (multiple resolutions), adaptive bitrate streaming (HLS/DASH), CDN distribution, chunked uploads, recommendation engine, view counting at scale.",
      },
      {
        id: "p6t5",
        title: "Design Ride-Sharing (Uber/Ola)",
        details:
          "Key concepts: real-time location tracking, geospatial indexing (QuadTree, Geohash), matching algorithm, surge pricing, ETA calculation, trip state machine, driver/rider apps.",
      },
      {
        id: "p6t6",
        title: "Design a File Storage System (Dropbox)",
        details:
          "Key concepts: chunked file storage, deduplication, sync conflict resolution, metadata service, block storage, versioning, sharing & permissions, bandwidth optimization.",
      },
      {
        id: "p6t7",
        title: "Design a Notification System",
        details:
          "Key concepts: multi-channel (push, SMS, email), priority queues, rate limiting per user, template engine, delivery tracking, user preferences, retry logic, vendor failover.",
      },
      {
        id: "p6t8",
        title: "Design a Ticket Booking System (BookMyShow)",
        details:
          "Key concepts: seat locking (temporary hold), distributed locking, handling concurrent bookings, payment integration, eventual consistency, high-traffic flash sales, waitlist.",
      },
      {
        id: "p6t9",
        title: "Design a Web Crawler",
        details:
          "Key concepts: BFS/DFS crawl strategy, URL frontier, politeness (robots.txt, crawl delay), deduplication (URL fingerprinting, content hashing), distributed crawling, trap detection.",
      },
      {
        id: "p6t10",
        title: "Design a Search Engine",
        details:
          "Key concepts: inverted index, tokenization & stemming, TF-IDF / BM25 ranking, PageRank, distributed indexing (sharding by term or document), typeahead/autocomplete, spell correction.",
      },
      {
        id: "p6t11",
        title: "Design an E-Commerce Platform (Amazon)",
        details:
          "Key concepts: product catalog (search + filtering), cart service, order pipeline (saga pattern), inventory management, payment processing, recommendation engine, review system.",
      },
      {
        id: "p6t12",
        title: "Design a Rate Limiter",
        details:
          "Key concepts: token bucket / sliding window algorithms, distributed rate limiting with Redis, per-user vs per-IP vs per-API limits, HTTP 429 handling, graceful degradation.",
      },
    ],
  },
  {
    id: "phase7",
    title: "Advanced & Real-World",
    icon: "Rocket",
    color: "#0C8599",
    topics: [
      {
        id: "p7t1",
        title: "Observability Stack",
        details:
          "Three pillars: Logging (ELK Stack), Metrics (Prometheus + Grafana), Tracing (Jaeger, Zipkin). Structured logging. Distributed tracing with correlation IDs. Alerting strategies (avoid alert fatigue). SLIs, SLOs, SLAs.",
      },
      {
        id: "p7t2",
        title: "Security in System Design",
        details:
          "Authentication: OAuth 2.0, JWT (stateless tokens), session-based. Authorization: RBAC, ABAC. Encryption: TLS in transit, AES at rest. OWASP Top 10 awareness. API security: input validation, SQL injection, XSS, CSRF, DDoS protection.",
      },
      {
        id: "p7t3",
        title: "Read Engineering Blogs",
        details:
          "Must-read blogs: Netflix Tech Blog, Uber Engineering, Stripe Blog, Meta Engineering, Airbnb Tech, Cloudflare Blog, AWS Architecture Blog. Study how real companies solved real problems at scale.",
      },
      {
        id: "p7t4",
        title: "Study Postmortems & Failures",
        details:
          "Read incident reports from major outages (AWS S3, Cloudflare, GitHub). Learn what went wrong and why. Understand cascading failures, blast radius, and how to design systems that fail gracefully.",
      },
      {
        id: "p7t5",
        title: "System Design Interview Framework",
        details:
          "Step 1: Clarify requirements (functional + non-functional). Step 2: Back-of-envelope estimation (QPS, storage, bandwidth). Step 3: High-level design (draw boxes and arrows). Step 4: Deep dive (pick 2-3 components). Step 5: Wrap up (bottlenecks, tradeoffs, future improvements).",
      },
    ],
  },
];

