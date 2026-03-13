# Challenge #13: Security Best Practices

**Difficulty:** Senior  
**Type:** Theory  
**Estimated Time:** 45 minutes  
**Topics:** OWASP Top 10, SQL injection, XSS, CSRF, security headers, authentication

## Instructions
Answer the questions below and review the code scenarios for security vulnerabilities.

---

## Question 1: OWASP Top 10

**Q1:** List and explain 5 items from the OWASP Top 10 web application security risks. For each, provide:
- Description of the vulnerability
- Example attack scenario
- Mitigation strategy

**YOUR ANSWER:**




---

## Question 2: SQL Injection

**Q2:** Even though we're using MongoDB, explain what SQL injection is and how similar NoSQL injection attacks work. How does using Mongoose help prevent these attacks?

**YOUR ANSWER:**




---

## Question 3: Cross-Site Scripting (XSS)

**Q3:** What is XSS? Explain the difference between:
- Stored XSS
- Reflected XSS
- DOM-based XSS

How do you prevent XSS in a MERN application?

**YOUR ANSWER:**




---

## Question 4: CSRF Protection

**Q4:** What is Cross-Site Request Forgery (CSRF)? How does it work? What are the common mitigation strategies?

**YOUR ANSWER:**




---

## Code Review: Security Vulnerabilities

Review the following code snippets and identify security issues:

### Scenario 1: Password Storage
```typescript
// User registration endpoint
app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;
  
  const user = new User({
    email,
    password: password,  // Storing plain text password
  });
  
  await user.save();
  res.json({ success: true });
});
```

**Security Issues:**




**How to Fix:**




---

### Scenario 2: JWT Secret

```typescript
// JWT token generation
const token = jwt.sign(
  { userId: user.id },
  'my-secret-key',  // Hardcoded secret
  { expiresIn: '30d' }  // Very long expiration
);
```

**Security Issues:**




**How to Fix:**




---

### Scenario 3: User Input in Query

```typescript
// Search endpoint
app.get('/api/search', async (req, res) => {
  const { query } = req.query;
  
  // Direct use of user input in MongoDB query
  const results = await Product.find({
    $where: `this.name.includes('${query}')`
  });
  
  res.json(results);
});
```

**Security Issues:**




**How to Fix:**




---

### Scenario 4: CORS Configuration

```typescript
// CORS setup
app.use(cors({
  origin: '*',  // Allow all origins
  credentials: true,
}));
```

**Security Issues:**




**How to Fix:**




---

## Question 5: Security Headers

**Q5:** What security headers should be included in HTTP responses? Explain the purpose of:
- Content-Security-Policy
- X-Frame-Options
- X-Content-Type-Options
- Strict-Transport-Security

**YOUR ANSWER:**




---

## Question 6: Rate Limiting

**Q6:** Why is rate limiting important? Design a rate limiting strategy for:
- Login endpoint (prevent brute force)
- API endpoints (prevent abuse)
- Public endpoints vs authenticated endpoints

**YOUR ANSWER:**




---

## References
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- Express Security Best Practices: https://expressjs.com/en/advanced/best-practice-security.html
- Helmet.js for security headers: https://helmetjs.github.io/
