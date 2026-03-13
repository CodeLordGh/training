# Challenge #17: System Design

**Difficulty:** Senior  
**Type:** Theory  
**Estimated Time:** 50 minutes  
**Topics:** Microservices, event-driven architecture, CAP theorem, distributed systems

## Instructions
Answer the questions and complete the design exercises below.

---

## Question 1: Microservices Architecture

**Q1:** What are microservices? Explain:
- Key characteristics of microservices
- Benefits compared to monolithic architecture
- Challenges and complexities
- When to use microservices vs monolith

**YOUR ANSWER:**




---

## Question 2: Service Communication

**Q2:** Compare different communication patterns between microservices:
- Synchronous (REST, gRPC)
- Asynchronous (message queues, event streams)

What are the trade-offs? When would you use each?

**YOUR ANSWER:**




---

## Question 3: CAP Theorem

**Q3:** Explain the CAP theorem:
- Consistency
- Availability
- Partition Tolerance

Why can you only choose 2 out of 3? Provide examples of systems that prioritize different combinations.

**YOUR ANSWER:**




---

## Question 4: Event-Driven Architecture

**Q4:** What is event-driven architecture? Explain:
- Event sourcing
- CQRS (Command Query Responsibility Segregation)
- Event bus/message broker
- Benefits and challenges

**YOUR ANSWER:**




---

## Question 5: API Gateway Pattern

**Q5:** What is an API Gateway? What problems does it solve in a microservices architecture? What features should an API Gateway provide?

**YOUR ANSWER:**




---

## System Design Exercise 1: URL Shortener

Design a URL shortening service (like bit.ly) that handles:
- 1 billion URLs
- 100 million daily active users
- High read-to-write ratio (100:1)

Address:
1. **API Design:** What endpoints do you need?
2. **Database Design:** Schema and database choice
3. **URL Generation:** How to generate short codes?
4. **Scalability:** How to handle high traffic?
5. **Caching:** What to cache and where?
6. **Analytics:** How to track click counts?

**YOUR DESIGN:**




---

## System Design Exercise 2: Real-Time Chat Application

Design a real-time chat application that supports:
- 1-on-1 messaging
- Group chats
- Online/offline status
- Message history
- File sharing

Address:
1. **Architecture:** Monolith or microservices?
2. **Real-Time Communication:** WebSockets, Server-Sent Events, or polling?
3. **Message Storage:** Database design
4. **Scalability:** How to handle millions of concurrent connections?
5. **Consistency:** How to ensure message ordering?
6. **Presence:** How to track online/offline status?

**YOUR DESIGN:**




---

## Question 6: Database Choice

**Q6:** For each scenario, choose an appropriate database and justify:

1. E-commerce product catalog with complex queries
2. User session storage
3. Real-time analytics
4. Social media posts and relationships
5. Time-series sensor data

Options: PostgreSQL, MongoDB, Redis, Cassandra, InfluxDB, Neo4j

**YOUR ANSWER:**




---

## Question 7: Distributed Transactions

**Q7:** What are distributed transactions? Explain the Two-Phase Commit protocol. What are the alternatives (Saga pattern, eventual consistency)?

**YOUR ANSWER:**




---

## Question 8: Service Discovery

**Q8:** In a microservices architecture, how do services find each other? Explain:
- Client-side discovery
- Server-side discovery
- Service registry (Consul, Eureka)

**YOUR ANSWER:**




---

## Diagram Exercise

Draw a high-level architecture diagram for a video streaming platform (like Netflix) that includes:
- User authentication
- Video catalog
- Video streaming
- Recommendations
- User profiles

Include:
- Services/components
- Databases
- Caching layers
- CDN
- Load balancers

**YOUR DIAGRAM (ASCII or description):**




