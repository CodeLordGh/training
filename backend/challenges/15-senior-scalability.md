# Challenge #15: Scalability Patterns

**Difficulty:** Senior  
**Type:** Theory  
**Estimated Time:** 40 minutes  
**Topics:** Horizontal scaling, load balancing, database sharding, caching, microservices

## Instructions
Answer the questions below. Consider real-world scalability challenges and solutions.

---

## Question 1: Horizontal vs Vertical Scaling

**Q1:** Explain the difference between horizontal and vertical scaling. What are the advantages and disadvantages of each approach? When would you choose one over the other?

**YOUR ANSWER:**




---

## Question 2: Load Balancing

**Q2:** What is load balancing? Explain at least 3 different load balancing algorithms (e.g., round-robin, least connections, IP hash). What are the trade-offs of each?

**YOUR ANSWER:**




---

## Question 3: Database Sharding

**Q3:** What is database sharding? Explain:
- How sharding works
- Different sharding strategies (range-based, hash-based, geographic)
- Challenges with sharding (cross-shard queries, rebalancing)
- When to implement sharding

**YOUR ANSWER:**




---

## Question 4: Caching Strategies

**Q4:** Explain different caching strategies:
- Cache-aside (lazy loading)
- Write-through
- Write-behind
- Refresh-ahead

For each, explain when to use it and what the trade-offs are.

**YOUR ANSWER:**




---

## Question 5: Stateless Architecture

**Q5:** Why is stateless architecture important for scalability? How do you handle session state in a stateless system? Compare different approaches (JWT, Redis sessions, sticky sessions).

**YOUR ANSWER:**




---

## Question 6: Database Replication

**Q6:** Explain database replication patterns:
- Master-slave replication
- Master-master replication
- Read replicas

What are the consistency trade-offs? How do you handle replication lag?

**YOUR ANSWER:**




---

## System Design Scenario

**Scenario:** You're building a social media platform that needs to handle:
- 10 million daily active users
- 100 million posts
- Real-time notifications
- Image uploads and storage
- Search functionality

Design a scalable architecture that addresses:

1. **Application Layer:**
   - How many servers?
   - Load balancing strategy?
   - Session management?

2. **Database Layer:**
   - Database choice and why?
   - Sharding strategy?
   - Replication setup?

3. **Caching Layer:**
   - What to cache?
   - Cache invalidation strategy?
   - Cache technology choice?

4. **Storage Layer:**
   - How to handle image uploads?
   - CDN strategy?

5. **Monitoring:**
   - What metrics to track?
   - How to detect bottlenecks?

**YOUR DESIGN:**




---

## Question 7: Microservices vs Monolith

**Q7:** Compare monolithic and microservices architectures. When would you choose microservices? What are the operational challenges of microservices?

**YOUR ANSWER:**




---

## Question 8: Message Queues

**Q8:** How do message queues (like RabbitMQ, Kafka) help with scalability? Provide examples of use cases where message queues are beneficial.

**YOUR ANSWER:**




---

## References
- System Design Primer: https://github.com/donnemartin/system-design-primer
- Scalability Patterns: https://microservices.io/patterns/
- Database Scaling: https://www.mongodb.com/basics/scaling
