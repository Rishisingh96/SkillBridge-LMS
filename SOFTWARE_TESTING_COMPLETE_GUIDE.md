# SOFTWARE TESTING: THE COMPLETE MASTER GUIDE

**From Absolute Beginner to Advanced Industry-Level QA Professional**

*A production-oriented learning document covering theory, practical workflows, tools, diagrams, interview preparation, and real-world scenarios.*

---

## How to Use This Guide

This document is designed as a complete self-study curriculum. It assumes you know **nothing** about software testing and takes you to the level expected of a QA Engineer, Test Engineer, Automation Test Engineer, or SDET (Software Development Engineer in Test) working in a modern software company.

**Recommended study order:** Read the modules sequentially the first time. After completing Modules 1–8 (manual testing fundamentals), revisit earlier modules only if something is unclear. Before interviews, study Modules 9–17 and the glossary carefully.

Each major topic follows this structure where applicable:

1. What is it?
2. Why is it required?
3. How does it work?
4. Step-by-step workflow
5. Practical example
6. Real-world industry scenario
7. Advantages
8. Disadvantages / Limitations
9. Common mistakes
10. Related concepts
11. Interview questions and detailed answers
12. Key takeaways

---

## Table of Contents

- [Module 1: Introduction to Software Testing](#module-1-introduction-to-software-testing)
- [Module 2: SDLC and STLC](#module-2-sdlc-and-stlc)
- [Module 3: Types of Software Testing](#module-3-types-of-software-testing)
- [Module 4: Manual Testing — Complete Practical Knowledge](#module-4-manual-testing--complete-practical-knowledge)
- [Module 5: Test Documentation](#module-5-test-documentation)
- [Module 6: Test Case Design Techniques](#module-6-test-case-design-techniques)
- [Module 7: Bug and Defect Management](#module-7-bug-and-defect-management)
- [Module 8: Automation Testing](#module-8-automation-testing)
- [Module 9: Programming and Testing Fundamentals](#module-9-programming-and-testing-fundamentals)
- [Module 10: Testing Tools — In-Depth Guide](#module-10-testing-tools--in-depth-guide)
- [Module 11: API Testing — Advanced](#module-11-api-testing--advanced)
- [Module 12: Database Testing](#module-12-database-testing)
- [Module 13: Performance and Security Testing](#module-13-performance-and-security-testing)
- [Module 14: Advanced Testing Concepts](#module-14-advanced-testing-concepts)
- [Module 15: Professional QA Workflow](#module-15-professional-qa-workflow)
- [Module 16: Best Practices and Common Mistakes](#module-16-best-practices-and-common-mistakes)
- [Module 17: Interview Preparation](#module-17-interview-preparation)
- [Glossary of Testing Terminology](#glossary-of-testing-terminology)
- [Final Revision Checklist](#final-revision-checklist)

---

# MODULE 1: INTRODUCTION TO SOFTWARE TESTING

## 1.1 What is Software Testing?

**Software Testing** is the process of evaluating a software application to find defects (bugs), verify that it meets its requirements, and confirm that it behaves correctly before it reaches real users.

More formally, software testing is the **systematic examination** of software artifacts — code, requirements, designs, databases, APIs, user interfaces — to detect differences between expected behavior and actual behavior.

Think of it like this: if software were a car, testing is the inspection before it goes on the road. Developers build the car. Testers try to break it — in a safe environment — so that real users never experience a breakdown at 120 km/h on a highway.

### Why does testing exist?

Software is written by humans, and humans make mistakes. Even senior developers with 20 years of experience introduce bugs. Testing exists because:

- **Humans are fallible** — a developer may misread a requirement, make a logic error, forget an edge case, or misunderstand how two modules interact.
- **Requirements are complex** — a bank's payment system has thousands of rules. It is nearly impossible for one person to hold all of them correctly in their head while coding.
- **Integration is unpredictable** — module A may work perfectly alone, module B may work perfectly alone, but when combined they produce wrong results.
- **Users are unforgiving** — a bug that crashes an app during a checkout loses money, customers, and reputation instantly.

### What happens if software is released without testing?

Consider real consequences:

| Scenario | Consequence without testing |
|---|---|
| E-commerce checkout calculates wrong total | Customers overcharged → refunds, legal complaints, lost trust |
| Hospital software shows wrong patient dosage | Potential loss of life — the worst possible outcome |
| Banking app allows negative balance | Financial fraud, regulatory penalties |
| Airline booking system double-books seats | Operational chaos, compensation costs |
| Social media app leaks private messages | Privacy breach, GDPR fines (up to 4% of global revenue) |

The famous **Therac-25** incident is the classic cautionary tale: a radiation therapy machine had a software bug that delivered massive radiation overdoses to patients, killing at least 3 people and injuring others — all because of inadequate software testing and over-reliance on software safety.

## 1.2 Objectives and Principles of Testing

### Objectives of testing

1. **Find defects** — the primary objective. Finding bugs early is cheaper than finding them in production.
2. **Verify correctness** — confirm software does what the requirements say.
3. **Validate suitability** — confirm the software actually solves the user's real problem (not just "works as specified").
4. **Build confidence** — give stakeholders evidence that the software is ready for release.
5. **Provide information** — testing produces data (defect reports, coverage metrics) that helps management make release decisions.
6. **Prevent defects** — through early involvement, testers help catch requirement misunderstandings before code is written (shift-left).

### Fundamental principles of testing (from ISTQB — International Software Testing Qualifications Board)

1. **Testing shows the presence of defects, not their absence.**
   Testing can prove a software *has* bugs; it can never prove it has *no* bugs. Even 10,000 passing tests cannot guarantee correctness.

2. **Exhaustive testing is impossible.**
   A login page alone has infinite combinations of inputs, browsers, devices, network conditions. You must use **risk-based prioritization** — test the most important things most thoroughly.

3. **Early testing saves time and money.**
   A bug found in requirements costs almost nothing to fix. The same bug found after release can cost thousands or millions. This is why modern teams involve testers from day one.

4. **Defects cluster together.**
   In practice, ~80% of bugs are found in ~20% of the code (Pareto principle). Complex modules — payment logic, authentication — attract more defects.

5. **Pesticide paradox.**
   If you run the same tests repeatedly, they eventually stop finding new bugs. Test suites must evolve: add new scenarios, vary test data, explore new areas.

6. **Testing is context-dependent.**
   Testing a banking app requires different rigor than testing a personal blog. Safety-critical software (medical, aviation) demands far more testing than a throwaway prototype.

7. **Absence-of-errors fallacy.**
   Even if software has zero known defects, it is still a failure if it doesn't solve the user's actual problem. A perfectly bug-free app that users can't figure out is worthless.

## 1.3 Software Quality and Reliability

- **Quality** is the degree to which software meets requirements and user expectations. Quality is multi-dimensional: correctness, usability, performance, security, maintainability.
- **Reliability** is the probability that software will perform its intended function without failure over a specified period under stated conditions. A reliable system survives crashes, restarts, network failures.

Quality is not a single thing — it is a set of attributes (the ISO 25010 quality model includes: functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability, portability).

## 1.4 Verification vs Validation

This is one of the most confusing and most frequently asked interview questions.

| Aspect | Verification | Validation |
|---|---|---|
| Question answered | "Are we building the product **right**?" | "Are we building the **right** product?" |
| Focus | Does the software conform to specifications? | Does the software satisfy user needs? |
| When | During development (ongoing) | After development (end) |
| Activities | Reviews, walkthroughs, inspections, unit tests | UAT, beta testing, real-user feedback |
| Example | Code review confirms login validates password correctly per spec | Users confirm the login flow is actually convenient and secure for real use |

**Concrete example:** A requirement says "password must be 8–16 characters." 
- **Verification:** Checking that the code enforces exactly 8–16 characters. ✓
- **Validation:** Discovering that real users find 16 characters too short for passphrases, or that the spec itself was wrong — the requirement should have been different.

**Memory trick:** *Verification = conformance to plan. Validation = fitness for purpose.*

## 1.5 Error vs Defect vs Bug vs Failure

These terms are used interchangeably in casual conversation but have precise meanings in testing:

| Term | Definition | Where it lives |
|---|---|---|
| **Error** (mistake) | A human mistake made by the developer | In the developer's mind |
| **Defect** (fault/bug) | The flaw in the code/document that results from the error | In the code or documents |
| **Failure** | The observable incorrect behavior when the defect is executed | In the running software |
| **Incident** | A single occurrence of a failure | Runtime event |

**Example:** A developer writes `if (age >= 18)` when the requirement says "under 18 cannot vote" — they meant `age < 18` for blocking. 
- The **error** was the developer's wrong logic.
- The **defect** is the inverted condition in the code.
- The **failure** is that a 16-year-old successfully votes when they shouldn't.

A defect can exist without ever causing a failure — e.g., dead code with a bug that never executes. Conversely, a failure can occur without a "bug" per se, e.g., a hardware failure or incorrect user input.

## 1.6 Quality Assurance vs Quality Control

| Aspect | Quality Assurance (QA) | Quality Control (QC) |
|---|---|---|
| Focus | **Process** — preventing defects | **Product** — finding defects |
| Question | "Are we doing things the right way?" | "Is the product right?" |
| Timing | Throughout the entire lifecycle | After product exists |
| Activities | Process audits, standards, training, test planning | Test execution, defect reporting, reviews |
| Who | Everyone in the team | Primarily testers |
| Proactive or reactive | Proactive (prevention) | Reactive (detection) |

**Analogy:** QA is designing the factory so it cannot produce defective cars. QC is inspecting each car on the assembly line.

In small companies, "QA Engineer" and "Tester" are often the same person. In mature organizations, QA is a broader discipline — some QA professionals never write a test case but improve the process so fewer bugs are created.

## 1.7 Tester vs QA Engineer vs Test Engineer vs SDET vs Test Lead

| Role | Focus | Coding? | Responsibilities |
|---|---|---|---|
| **Manual Tester** | Execute test cases, find bugs | No (or minimal) | Test case writing, execution, bug reporting |
| **Test Engineer** | Both manual and automation | Yes | Test design, automation scripts, CI integration |
| **QA Engineer** | Quality of process + product | Varies | Test strategy, process improvement, compliance, testing |
| **SDET** | Build testing infrastructure | Heavy | Develop test frameworks, tools, pipelines — testing as software engineering |
| **Test Lead / QA Lead** | Team leadership | Depends | Planning, estimation, mentoring, stakeholder communication, release decisions |

**SDET vs Test Automation Engineer:** An automation engineer writes test scripts using existing frameworks. An SDET *builds* the frameworks, internal tools, and infrastructure that make testing scalable — closer to a software developer who specializes in testability.

## 1.8 Role of Testing in Software Companies

Testing sits at the intersection of development, product, and business:

- **Gatekeeper for releases** — no release ships without QA sign-off (in most companies).
- **Voice of the user** — testers simulate real user behavior and edge cases developers miss.
- **Risk manager** — by identifying high-risk areas, testers help the business prioritize.
- **Quality advocate** — testers often push back on unrealistic deadlines with data ("this change touches payment logic; we need X days").

**Typical QA involvement ratio:** Industry studies suggest testers should be involved ~30% earlier in the lifecycle than in traditional waterfall — i.e., from requirements onward, not just after "coding is done."

## 1.9 Module 1 — Exercises

1. Define software testing in your own words, then compare your definition with the one in section 1.1.
2. List 5 consequences of releasing untested software for a food-delivery app.
3. Explain verification vs validation using an example from your daily life (not software).
4. A bug exists in code but never causes a user-visible problem. Is it an error, defect, or failure? Explain.
5. Write a scenario where QA (process) prevents a bug that QC (testing) would otherwise catch.

---
# MODULE 2: SDLC AND STLC

## 2.1 What is SDLC?

**SDLC (Software Development Life Cycle)** is the structured process a software product goes through from idea to retirement. It exists because software development is complex and expensive — without a defined process, teams produce inconsistent, buggy, late software.

There are several SDLC models (Waterfall, V-Model, Agile/Scrum, Spiral, Iterative). The *phases* are similar across all models; what changes is how the phases are sequenced and repeated.

## 2.2 The Seven Phases of SDLC

### Phase 1 — Requirement Analysis / Feasibility Study

**What happens:** Business stakeholders, product owners, analysts, and sometimes testers gather and analyze what the software must do. Questions answered: *What problem are we solving? Who are the users? What features are needed? Is it technically and financially feasible?*

**Outputs:** Business requirement document (BRD), Software Requirement Specification (SRS), use case diagrams, user stories.

**Testing relevance:** This is where testers add enormous value by asking "what happens if...?" questions. A requirement like "user can reset password" raises questions: How long is the reset link valid? What if the email doesn't arrive? Can the link be reused? Every unanswered question is a future bug.

**Real-world example:** For a food delivery app, requirements might include: "Users can browse restaurants," "Users can place orders," "Delivery partners can accept/reject orders." The analyst discovers that "browse restaurants" must include filtering by cuisine, price, rating — details that shape everything downstream.

### Phase 2 — Planning

**What happens:** Project managers estimate cost, time, resources, and scope. Risks are identified. The team decides technology stack, team size, timeline, and budget.

**Outputs:** Project plan, resource allocation, risk register, communication plan.

**Testing relevance:** Test estimation happens here — how many test cases, how much automation effort, what environments are needed.

### Phase 3 — Design

**What happens:** Architects and senior developers design the system: database schema, API contracts, UI wireframes, system architecture, technology choices.

**Outputs:** High-level design (HLD), low-level design (LLD), database ER diagrams, API specifications (OpenAPI/Swagger), UI mockups.

**Testing relevance:** Testers review designs early (shift-left). A design review can reveal: "This API has no rate limiting — a bot could hammer it." Catching this at design stage costs hours; catching it after deployment costs weeks.

### Phase 4 — Development / Coding

**What happens:** Developers write code based on the design. Code reviews, pair programming, and unit tests happen here.

**Outputs:** Source code, unit tests, code documentation.

**Testing relevance:** Developers write unit tests. Testers may write test cases in parallel. Continuous Integration (CI) runs automated checks on every code change.

### Phase 5 — Testing / QA

**What happens:** The dedicated testing phase in traditional models. Testers execute test cases, find defects, verify fixes, and decide release readiness.

**Outputs:** Test execution reports, defect reports, test summary report.

**Note:** In Agile, testing is not a separate phase — it happens continuously within every sprint.

### Phase 6 — Deployment / Release

**What happens:** Approved software is deployed to production. This includes deployment scripts, database migrations, feature flags, monitoring setup.

**Outputs:** Deployed application, release notes, deployment logs.

**Testing relevance:** Smoke testing after deployment confirms the release is healthy. Production validation (synthetic monitoring) continues after go-live.

### Phase 7 — Maintenance

**What happens:** The longest phase. Bug fixes, patches, updates, new features, performance tuning, and eventually retirement.

**Outputs:** Hotfixes, version updates, maintenance reports.

**Testing relevance:** Regression testing after every fix. Some organizations run parallel production (old version) during deployment for instant rollback.

## 2.3 SDLC Models

| Model | Description | Testing Implication |
|---|---|---|
| **Waterfall** | Linear, sequential — each phase completes before next starts | Testing happens once at the end; defects found late are expensive |
| **V-Model** | Each dev phase has a corresponding test phase (verification on left, validation on right) | Testing planned in parallel with development; early test design |
| **Agile/Scrum** | Iterative, short sprints (~2 weeks), continuous feedback | Testing is continuous, embedded in every sprint |
| **Iterative/Incremental** | Build in versions, each adds functionality | Regression testing after each iteration |
| **Spiral** | Risk-driven, repeated cycles of planning, risk analysis, engineering, evaluation | Heavy emphasis on risk-based testing |

**V-Model diagram concept:** Requirements ↔ Acceptance Testing; Design ↔ System Testing; Architecture ↔ Integration Testing; Coding ↔ Unit Testing.

## 2.4 What is STLC?

**STLC (Software Testing Life Cycle)** is the testing counterpart of SDLC — a structured process for testing activities. While SDLC covers *building* software, STLC covers *verifying* it.

STLC phases:

1. **Requirement Analysis** — testers study requirements, ask clarifying questions, identify testable requirements, and begin thinking about test scenarios.
2. **Test Planning** — define scope, strategy, resources, schedule, tools, environments, risks, and entry/exit criteria.
3. **Test Case Development** — write detailed test cases, test data, and test suites based on requirements and design.
4. **Test Environment Setup** — configure servers, databases, browsers, devices, test data, and integrations needed to execute tests.
5. **Test Execution** — run test cases, record actual results, compare with expected results, log defects.
6. **Defect Reporting / Retesting** — report bugs, verify fixes, retest affected areas.
7. **Test Closure** — final review, test summary report, lessons learned, archive artifacts.

## 2.5 SDLC vs STLC — Detailed Comparison

| Aspect | SDLC | STLC |
|---|---|---|
| Focus | Building software | Verifying software |
| Phases | 7 phases (requirements → maintenance) | 7 phases (analysis → closure) |
| Output | Working software | Test artifacts (plans, cases, reports) |
| When it starts | Project kickoff | Requirement analysis phase |
| When it ends | Maintenance ends (or product retires) | Test closure per release |
| Who owns it | Project manager, developers | QA lead, testers |
| Deliverable | Application | Confidence + defect data |

**Relationship:** STLC runs *inside* SDLC. Each SDLC phase triggers corresponding STLC activities. Testing doesn't wait for "the testing phase" — it runs continuously alongside development.

## 2.6 Mermaid Diagram — SDLC

```mermaid
flowchart LR
    A[Requirement Analysis] --> B[Planning]
    B --> C[Design]
    C --> D[Development]
    D --> E[Testing]
    E --> F[Deployment]
    F --> G[Maintenance]
```

## 2.7 Mermaid Diagram — STLC

```mermaid
flowchart LR
    A[Requirement Analysis] --> B[Test Planning]
    B --> C[Test Case Development]
    C --> D[Test Environment Setup]
    D --> E[Test Execution]
    E --> F[Defect Reporting & Retesting]
    F --> G[Test Closure]
```

## 2.8 Mermaid Diagram — SDLC/STLC Relationship

```mermaid
flowchart TD
    subgraph SDLC
        R[Requirements] --> P[Planning] --> De[Design] --> Dev[Development] --> T[Testing] --> Rel[Release] --> M[Maintenance]
    end
    subgraph STLC
        RA[Req Analysis] --> TP[Test Planning] --> TC[Test Case Dev] --> ES[Env Setup] --> TE[Test Execution] --> DR[Defect Reporting] --> CL[Test Closure]
    end
    R -.-> RA
    De -.-> TC
    Dev -.-> ES
    T -.-> TE
```

## 2.9 Practical Example — E-commerce Website Project

**SDLC walkthrough:**
- *Requirements:* Users can register, browse products, add to cart, checkout, pay.
- *Planning:* 3-month timeline, 2 devs, 1 tester, React + Node.js + PostgreSQL.
- *Design:* REST API for products/orders, PostgreSQL schema, React frontend.
- *Development:* Developers build features sprint by sprint.
- *Testing:* Testers verify each feature, run regression, performance, security tests.
- *Deployment:* Deploy to AWS, monitor.
- *Maintenance:* Fix bugs, add features.

**STLC walkthrough (for the checkout feature):**
- *Req Analysis:* "Users can checkout with credit card or PayPal." Testers ask: What if payment fails? What about partial refunds? Currency handling?
- *Test Planning:* Scope = checkout flow, tools = Postman + Selenium, environment = staging.
- *Test Case Development:* 45 test cases covering happy path, payment failures, edge cases.
- *Env Setup:* Staging server with test payment gateway.
- *Test Execution:* Run cases, find 7 defects.
- *Defect Reporting:* Log bugs, verify fixes, retest.
- *Test Closure:* 95% pass rate, 2 low-severity bugs deferred, sign-off for release.

## 2.10 Module 2 — Exercises

1. Draw the SDLC phases and explain what a tester does in each phase.
2. Why is testing not a separate phase in Agile? Explain with an example.
3. List 3 risks of skipping requirement analysis in STLC.
4. A project uses Waterfall. When would you start writing test cases? Justify.

---
# MODULE 3: TYPES OF SOFTWARE TESTING

Software testing is not one activity — it is a family of techniques, each designed for a specific purpose. Understanding *which type to use when* is what separates a junior tester from a senior one.

Testing types are broadly divided into:
- **Functional Testing** — does the software do what it should? (features, business logic)
- **Non-Functional Testing** — how well does it do it? (performance, security, usability)

---

## PART A: FUNCTIONAL TESTING

### 3.1.1 Unit Testing

**What:** Testing the smallest testable piece of code — a function, method, or class — in isolation.

**Purpose:** Verify that individual units of logic work correctly before they're integrated.

**Who does it:** Primarily developers, but testers should understand it.

**Example:** Testing a `calculateDiscount(price, couponCode)` function with various inputs.

**Tools:** JUnit (Java), Jest/Vitest (JavaScript), PyTest (Python), NUnit (.NET).

**Characteristics:**
- Fast (milliseconds per test)
- No external dependencies (database, network mocked)
- Written alongside code (test-driven or not)
- High code coverage target (often 80%+)

**Limitation:** Unit tests can't catch integration problems — two perfectly working units can still fail together.

**Real-world:** A banking app's `validateEmail()` function is unit-tested with 50 different email formats before any UI exists.

---

### 3.1.2 Integration Testing

**What:** Testing how individual units/modules work *together*. Verifies interfaces and interactions between components.

**Purpose:** Catch defects that only appear when components interact — API contracts, database queries, message passing.

**Levels:**
- **Component integration:** Testing that a service correctly calls its database layer.
- **System integration:** Testing that frontend correctly communicates with backend API.
- **Big-bang:** Integrate everything at once, then test (risky).
- **Incremental:** Integrate and test one module at a time (safer, preferred).

**Example:** Testing that when a user submits a registration form, the frontend correctly sends data to the API, the API correctly writes to the database, and the response is correctly displayed.

**Tools:** Postman (API), Selenium/Playwright (UI+API), TestNG, JUnit with Spring Boot Test.

**Real-world:** An e-commerce site's "add to cart" feature works in isolation, but when the inventory service and cart service are integrated, the stock count doesn't update — integration testing catches this.

---

### 3.1.3 System Testing

**What:** Testing the complete, integrated software system against requirements. The software is treated as a black box — testers don't see the code, only inputs and outputs.

**Purpose:** Verify that the entire system meets all functional and non-functional requirements.

**Scope:** All features, all user roles, all integrations, all environments.

**Example:** Testing a complete hospital management system — registration, appointments, prescriptions, billing, reports — end to end.

**When:** After integration testing passes, before UAT.

**Types within system testing:** Functional system testing, GUI testing, usability testing, performance testing, security testing.

---

### 3.1.4 Smoke Testing

**What:** A quick, shallow test to verify that the most critical functions of a new build work. Think of it as "turning on the car to see if it starts."

**Purpose:** Decide whether a build is stable enough for further, more thorough testing. If smoke testing fails, the build is rejected immediately — no point running 500 test cases on a broken build.

**When:** After every new build/deployment.

**Characteristics:**
- Small number of test cases (~10-50)
- Covers only critical paths (login, core features)
- Executed quickly (~15-30 minutes)
- Pass/fail gate for further testing

**Example:** For an e-commerce site, smoke tests might be: homepage loads, user can log in, product search works, add to cart works. If login fails, reject the build.

**Real-world:** A team deploys a new version at 9 AM. Smoke tests run for 20 minutes. Login is broken → build rejected → developers fix → redeploy at 10:30 AM → smoke passes → full regression starts.

---

### 3.1.5 Sanity Testing

**What:** A narrow, focused test on specific functionality after a bug fix or small change. Verifies that the fix works and didn't break the immediate area.

**Purpose:** Quick verification that a specific fix is correct before running full regression.

**When:** After a bug fix, after a small code change, after a hotfix deployment.

**Difference from Smoke Testing:**

| Aspect | Smoke Testing | Sanity Testing |
|---|---|---|
| Scope | Broad — critical functions of entire system | Narrow — specific fixed functionality |
| Trigger | New build/deployment | Bug fix or small change |
| Purpose | Is build stable enough for testing? | Is the fix correct? |
| Test cases | ~10-50 predefined | ~5-20 focused |
| Who decides | QA lead | Tester executing the fix |

**Example:** A bug was reported: "Discount code SAVE10 doesn't apply 10% discount." After the developer fixes it, sanity testing verifies: the code applies correctly, the discount appears in cart, the final price is correct. No need to test unrelated features.

---

### 3.1.6 Regression Testing

**What:** Re-testing previously tested functionality after changes (new features, bug fixes, code refactoring, environment changes) to ensure existing functionality still works.

**Purpose:** Catch unintended side effects of changes. Software is like a house of cards — changing one thing can break something else.

**When:** After every code change, every release, every environment update.

**Scope:** Can be full regression (all test cases) or partial regression (affected areas only).

**Example:** A developer adds a "wishlist" feature. Regression testing verifies that login, checkout, search, and all existing features still work — the new feature shouldn't have broken anything.

**Challenge:** Full regression can take days. Teams use risk-based selection, automated regression suites, and smoke+sanity subsets.

**Tools:** Selenium, Playwright, Cypress for UI; JUnit, Jest for unit; Postman/Newman for API.

---

### 3.1.7 Retesting

**What:** Re-testing a specific defect that was reported and supposedly fixed. Verifies that the bug is actually resolved.

**Purpose:** Confirm the fix works.

**Difference from Regression Testing:**

| Aspect | Retesting | Regression Testing |
|---|---|---|
| Focus | Specific defect that was fixed | All or affected functionality |
| Trigger | Developer marks defect as fixed | Any code change |
| Test cases | The original failing test case(s) | Broad test suite |
| Purpose | Verify fix | Verify no new bugs introduced |

**Workflow:** Bug reported → Developer fixes → Tester retests the exact scenario → If pass, defect closed. If fail, defect reopened.

---

### 3.1.8 User Acceptance Testing (UAT)

**What:** Final testing phase where actual end-users (or business representatives) verify that the software meets their needs and is ready for production.

**Purpose:** Validate that the software solves the real business problem — not just that it works technically.

**Who performs it:** Business users, product owners, client representatives — NOT the development or QA team.

**When:** After system testing passes, before production release.

**Characteristics:**
- Based on real business scenarios
- Tests "fitness for purpose" not "conformance to spec"
- Less structured than QA testing — more exploratory
- Defects found here are often requirement misunderstandings

**Example:** A bank's UAT team tests the new mobile banking app by performing real transactions — checking balance, transferring money, paying bills — exactly as a customer would.

**Alpha vs Beta (related concepts):**
- **Alpha testing:** Internal testing by the organization's own staff before external release.
- **Beta testing:** Limited release to external users who provide feedback before full launch.

---

### 3.1.9 End-to-End (E2E) Testing

**What:** Testing the complete flow of a user journey from start to finish, across all integrated systems.

**Purpose:** Verify that the entire system works together as users will actually use it.

**Example:** For an e-commerce site, E2E test: register → browse → add to cart → checkout → payment → order confirmation → receive email → track order.

**Tools:** Selenium, Playwright, Cypress, TestCafe.

**Characteristics:**
- Tests real user workflows
- Crosses multiple systems (frontend, backend, payment gateway, email service)
- Slower than unit/integration tests
- Most prone to flakiness (timing, network, third-party dependencies)

**Real-world:** An E2E test might fail because the payment gateway's test environment is slow, not because the code is broken — this is why E2E tests need robust wait strategies.

---

### 3.1.10 API Testing

**What:** Testing the Application Programming Interface (API) directly — sending requests and verifying responses without going through the UI.

**Purpose:** Verify that APIs return correct data, handle errors properly, enforce authentication/authorization, and perform under load.

**Why it's critical:** Modern applications are API-first. The UI is just one consumer of the API. If the API has bugs, every client (mobile app, web app, third-party integrations) is affected.

**What to test:**
- Correct HTTP status codes (200, 201, 400, 401, 403, 404, 500)
- Response body structure and data accuracy
- Response headers
- Authentication and authorization
- Input validation (invalid data, missing fields, wrong types)
- Rate limiting
- Error handling
- Performance under load

**Tools:** Postman, REST Assured (Java), Supertest (Node.js), Karate, k6.

**Example:** Testing `POST /api/users` with valid data returns 201 and user object; with invalid email returns 400 and error message; without auth token returns 401.

**Detailed coverage in Module 11.**

---

### 3.1.11 Database Testing

**What:** Verifying that data is correctly stored, retrieved, updated, and deleted in the database. Testing data integrity, constraints, relationships, and transactions.

**Purpose:** Ensure data accuracy and consistency — the most critical asset of any application.

**What to test:**
- CRUD operations (Create, Read, Update, Delete)
- Data integrity (no orphaned records, no duplicates)
- Constraints (NOT NULL, UNIQUE, FOREIGN KEY, CHECK)
- Transactions (ACID properties — Atomicity, Consistency, Isolation, Durability)
- Referential integrity (foreign key relationships)
- Data migration scripts
- Database performance (query optimization)

**Tools:** SQL queries, DB validation tools, Postman (API + DB), custom scripts.

**Example:** After a user updates their profile name via UI, verify in database: `SELECT name FROM users WHERE id = 123;` returns the updated name.

**Detailed coverage in Module 12.**

---

### 3.1.12 Exploratory Testing

**What:** Simultaneous learning, test design, and test execution. The tester explores the application freely, using their knowledge and intuition to find bugs that scripted tests miss.

**Purpose:** Find bugs in areas that predefined test cases don't cover. Discover unexpected behavior. Learn the application deeply.

**When:** Throughout the testing cycle, especially early when requirements are unclear, and late when looking for edge cases.

**Characteristics:**
- No predefined test cases
- Tester uses creativity and domain knowledge
- Requires experienced testers
- Complements scripted testing (doesn't replace it)

**Example:** A tester exploring a food delivery app might try: ordering with no internet, changing quantity mid-checkout, applying multiple coupons, using browser back button during payment — scenarios no one wrote test cases for.

**Session-based Exploratory Testing (SBT):** Time-boxed exploration sessions (e.g., 90 minutes) with specific charters: "Explore the payment flow looking for currency rounding errors."

---

### 3.1.13 Ad-hoc Testing

**What:** Informal, unplanned testing performed without test cases or documentation, based on the tester's understanding of the application.

**Purpose:** Quick verification, finding obvious bugs, complementing formal testing.

**Difference from Exploratory Testing:**

| Aspect | Ad-hoc Testing | Exploratory Testing |
|---|---|---|
| Planning | None | Charter/session-based |
| Documentation | None | Session notes, findings |
| Structure | Completely informal | Semi-structured |
| Goal | Quick bug finding | Deep investigation |

**When:** After deployment of small fixes, when time is limited, or as a complement to formal testing.

---

### 3.1.14 Alpha Testing

**What:** Testing performed by the organization's own employees or a controlled group of internal users before external release.

**Purpose:** Find bugs in a realistic environment before real customers see them.

**Characteristics:**
- Internal environment (not production)
- Internal testers/users
- May include developers observing
- Goal: find critical bugs before beta

**Example:** A company's employees use the new HR portal for 2 weeks before it's released to all employees. They report bugs and UX issues.

---

### 3.1.15 Beta Testing

**What:** Limited release to external users (real customers or selected partners) who use the product in their real environment and provide feedback.

**Purpose:** Validate the product in real-world conditions with real users before full public launch.

**Characteristics:**
- External users
- Real environment (production-like)
- Feedback collection mechanism
- Goal: find issues that internal testing missed

**Example:** A new mobile banking app is released to 1000 selected customers. They use it for a month, report issues via in-app feedback. The bank fixes critical issues before full rollout.

---

## PART B: NON-FUNCTIONAL TESTING

Non-functional testing evaluates *how* the system performs, not *what* it does. It covers quality attributes beyond functionality.

### 3.2.1 Performance Testing

**What:** Testing to evaluate how the system performs under expected and peak load conditions. Measures speed, stability, scalability.

**Purpose:** Ensure the system meets performance requirements — response times, throughput, resource usage.

**Metrics:**
- **Response time:** How long a request takes
- **Throughput:** Requests per second
- **Concurrent users:** How many users simultaneously
- **Resource utilization:** CPU, memory, disk, network

**Types of performance testing:** Load, stress, spike, endurance, scalability (detailed below).

**Tools:** JMeter, k6, Gatling, LoadRunner, Locust.

**Example:** An e-commerce site must handle 10,000 concurrent users during a flash sale with <2 second page load time.

---

### 3.2.2 Load Testing

**What:** Testing the system under *expected* load conditions — the normal or peak usage it was designed for.

**Purpose:** Verify the system performs correctly and meets SLA (Service Level Agreement) under normal conditions.

**Example:** Testing a website with 1000 concurrent users (the expected peak) to verify it loads in <2 seconds.

**Key question:** "Does the system work correctly under the load we expect?"

---

### 3.2.3 Stress Testing

**What:** Testing the system *beyond* its expected capacity to find the breaking point.

**Purpose:** Determine how the system behaves under extreme load — does it fail gracefully? Does it recover?

**Example:** Gradually increasing load from 1000 → 5000 → 10,000 → 20,000 users until the system crashes or response time exceeds threshold.

**What to observe:** Does it crash? Does it recover? Are errors handled gracefully? Is data corrupted?

**Key difference from Load Testing:**

| Aspect | Load Testing | Stress Testing |
|---|---|---|
| Load level | Expected/normal | Beyond capacity |
| Goal | Verify performance meets SLA | Find breaking point, test recovery |
| Outcome | Pass/fail against SLA | Identify limits, graceful degradation |

---

### 3.2.4 Spike Testing

**What:** Testing with sudden, extreme increases in load.

**Purpose:** Verify the system handles sudden traffic surges (e.g., product launch, viral content, flash sale announcement).

**Example:** Load jumps from 100 → 10,000 users in 1 minute, stays for 5 minutes, drops back to 100.

**Real-world:** A celebrity tweets about a product → traffic spikes 100x in seconds → system must not crash.

---

### 3.2.5 Endurance Testing (Soak Testing)

**What:** Testing the system under sustained load over a long period (hours or days).

**Purpose:** Find memory leaks, resource exhaustion, performance degradation over time.

**Example:** Running 500 concurrent users continuously for 24 hours. Monitoring memory usage — does it steadily increase (memory leak) or stay stable?

**What it catches:** Memory leaks, connection pool exhaustion, log file growth, cache degradation.

---

### 3.2.6 Scalability Testing

**What:** Testing how well the system scales up (or down) with increasing load, by adding resources.

**Purpose:** Verify the system can handle growth — more users, more data, more transactions.

**Example:** Can the system handle 10,000 users if we add 2 more servers? Does performance improve proportionally?

**Key question:** "Can we scale horizontally (more servers) or vertically (bigger server) to meet demand?"

---

### 3.2.7 Security Testing

**What:** Testing to identify vulnerabilities, threats, and risks in the system. Ensures data confidentiality, integrity, and availability.

**Purpose:** Protect against unauthorized access, data breaches, attacks.

**What to test:**
- Authentication (login, passwords, MFA)
- Authorization (access control, role-based permissions)
- Input validation (SQL injection, XSS)
- Session management
- Data encryption
- API security
- Network security

**Tools:** OWASP ZAP, Burp Suite, Nessus, Qualys.

**OWASP Top 10** is the standard checklist for web application security (detailed in Module 13).

---

### 3.2.8 Usability Testing

**What:** Testing how easy and intuitive the software is to use. Evaluates user experience (UX).

**Purpose:** Ensure users can accomplish tasks efficiently, effectively, and satisfactorily.

**What to evaluate:**
- Ease of learning
- Efficiency of use
- Memorability
- Error rate
- Satisfaction
- Accessibility

**Example:** Can a first-time user complete checkout without instructions? Are error messages helpful?

**Methods:** User testing, heuristic evaluation, accessibility testing, A/B testing.

---

### 3.2.9 Accessibility Testing

**What:** Testing that the software is usable by people with disabilities — visual, auditory, motor, cognitive.

**Purpose:** Ensure compliance with accessibility standards (WCAG — Web Content Accessibility Guidelines) and inclusive design.

**What to test:**
- Screen reader compatibility
- Keyboard navigation
- Color contrast
- Alt text for images
- Focus indicators
- ARIA labels

**Tools:** axe, WAVE, Lighthouse, NVDA, JAWS.

**Example:** A blind user navigates the website using only keyboard and screen reader. Can they complete a purchase?

---

### 3.2.10 Compatibility Testing

**What:** Testing that the software works across different environments — browsers, operating systems, devices, screen sizes.

**Purpose:** Ensure consistent experience for all users regardless of their setup.

**Dimensions:**
- **Browser compatibility:** Chrome, Firefox, Safari, Edge
- **OS compatibility:** Windows, macOS, Linux, iOS, Android
- **Device compatibility:** Desktop, tablet, mobile
- **Screen resolution:** Different sizes and orientations
- **Network conditions:** WiFi, 4G, 3G, offline

**Tools:** BrowserStack, Sauce Labs, LambdaTest.

---

### 3.2.11 Cross-Browser Testing

**What:** Specifically testing that the web application works correctly across different browsers and browser versions.

**Purpose:** Different browsers render HTML/CSS/JavaScript differently. A feature working in Chrome might break in Safari.

**Example:** A CSS animation works in Chrome but is janky in Firefox. A JavaScript API is supported in Chrome but not in older Safari.

**Tools:** Selenium Grid, Playwright (multi-browser), Cypress (limited), BrowserStack.

---

### 3.2.12 Reliability Testing

**What:** Testing that the software performs its intended function consistently over time under specified conditions.

**Purpose:** Measure probability of failure-free operation. Critical for systems where failure is unacceptable (medical, aviation, finance).

**Metrics:**
- **MTBF (Mean Time Between Failures):** Average time between failures
- **MTTR (Mean Time To Repair):** Average time to fix a failure
- **Availability:** Percentage of time system is operational

**Example:** A pacemaker's software must have 99.999% reliability — downtime is not an option.

---

### 3.2.13 Recovery Testing

**What:** Testing how the system recovers from failures — crashes, power loss, network failures, database corruption.

**Purpose:** Ensure the system can recover gracefully and maintain data integrity.

**Example:** Simulate a server crash during a transaction. Does the system roll back correctly? Does it recover without data loss?

**What to test:**
- Database recovery after crash
- Transaction rollback
- Session recovery
- Backup restoration
- Graceful degradation

---

### 3.2.14 Installation Testing

**What:** Testing the installation and uninstallation process of the software.

**Purpose:** Ensure the software can be installed, upgraded, and uninstalled correctly in various environments.

**What to test:**
- Fresh installation
- Upgrade from previous version
- Uninstallation (complete removal)
- Installation on different OS/configurations
- Handling of dependencies
- Rollback if installation fails

**Example:** Installing a desktop application on Windows 10, upgrading from v1.0 to v2.0, uninstalling — verify no leftover files, registry entries, or services.

---

## 3.3 Comparison Tables — Similar Concepts

### Smoke vs Sanity vs Regression vs Retesting

| Aspect | Smoke | Sanity | Regression | Retesting |
|---|---|---|---|---|
| Scope | Broad (critical paths) | Narrow (specific fix) | Broad (all/affected) | Specific defect |
| Trigger | New build | Bug fix | Any change | Defect fix verified |
| Purpose | Build stability | Fix correctness | No new bugs | Bug resolved |
| Frequency | Every build | Every fix | Every release | Every fix |

### Load vs Stress vs Spike vs Endurance

| Aspect | Load | Stress | Spike | Endurance |
|---|---|---|---|---|
| Load level | Expected | Beyond capacity | Sudden surge | Sustained normal |
| Duration | Short | Short | Very short | Long (hours/days) |
| Goal | Meet SLA | Find breaking point | Handle surges | Find leaks |

---

## 3.4 Module 3 — Exercises

1. For a new feature "password reset via email," list which testing types apply and why.
2. Explain the difference between alpha and beta testing with a real product example.
3. When would you choose exploratory testing over scripted testing?
4. A website must handle 5000 concurrent users. Which performance tests would you run and in what order?
5. Design 3 security test scenarios for a login page.

---
# MODULE 4: MANUAL TESTING — COMPLETE PRACTICAL KNOWLEDGE

## 4.1 What is Manual Testing?

**Manual testing** is the process of executing test cases by hand — a human tester interacts with the software through its UI, API, or other interface, observes the results, and compares them with expected outcomes. No automation tools execute the tests.

Even in the age of automation, manual testing remains essential because:
- Not everything can be automated (usability, visual appearance, exploratory scenarios)
- Automation requires upfront investment — manual testing validates requirements before automation is written
- Human intuition finds bugs that scripts miss
- UAT is inherently manual (real users)

## 4.2 Manual Testing Workflow — Step by Step

### Step 1: Understand Requirements

The tester receives requirements (SRS, user stories, acceptance criteria) and studies them thoroughly. Key activities:
- Read the requirement document
- Ask clarifying questions
- Identify ambiguities and contradictions
- Understand business context
- Identify testable requirements

**Example:** Requirement says "User can upload profile picture." Questions: What formats? Max size? What if upload fails? Can they remove it? What happens to old picture?

### Step 2: Test Planning

Create a test plan covering:
- Scope (what will be tested)
- Approach (techniques, types)
- Resources (people, tools, environments)
- Schedule (when testing happens)
- Entry criteria (when testing can start)
- Exit criteria (when testing is done)
- Risks and contingencies

### Step 3: Test Scenario Identification

Break requirements into high-level scenarios — "what needs to be tested" without detailing steps.

**Example scenarios for login:**
- Valid login with correct credentials
- Invalid login with wrong password
- Login with non-existent user
- Login with empty fields
- Login with SQL injection attempt
- Session timeout and re-login
- Login with "remember me" checked
- Concurrent login from multiple devices

### Step 4: Test Case Writing

Convert scenarios into detailed, executable test cases with:
- Test case ID
- Title/description
- Preconditions
- Test steps (numbered)
- Test data
- Expected result
- Actual result (filled during execution)
- Status (Pass/Fail/Blocked)

### Step 5: Test Environment Setup

Ensure the environment matches production as closely as possible:
- Correct application build
- Database with test data
- Required integrations (payment gateway test mode, email service)
- Correct browser/OS/device
- Network conditions

### Step 6: Test Execution

Execute test cases step by step:
- Follow steps exactly
- Record actual results
- Compare with expected
- Log defects for failures
- Retest after fixes
- Update test case status

### Step 7: Defect Reporting

For each failure, create a detailed bug report (covered in Module 7).

### Step 8: Test Closure

- Verify all test cases executed
- Verify all defects resolved or deferred
- Generate test summary report
- Archive test artifacts
- Conduct lessons learned

## 4.3 How a Professional QA Engineer Works in a Company

**Daily routine in an Agile team:**

**Sprint Planning (Monday):**
- QA reviews user stories with developers and product owner
- Asks clarifying questions about acceptance criteria
- Estimates testing effort
- Identifies risks and dependencies

**Mid-Sprint:**
- Developers complete stories → move to "In Review"
- QA picks up stories for testing
- QA writes test cases while developers code (parallel work)
- Daily standup: report testing progress, blockers

**Story Testing:**
- QA tests the feature in the staging environment
- Finds bugs → reports in Jira
- Developer fixes → QA retests
- QA marks story as "Done" when acceptance criteria met
- Story moves to "Done" column

**Sprint End:**
- QA runs regression on completed stories
- Participates in sprint review/demo
- Sprint retrospective: discuss what went well, what to improve

**Release:**
- Full regression testing
- Performance and security testing
- UAT coordination
- Production deployment support
- Smoke testing after deployment

## 4.4 Analyzing Requirements — Deep Dive

### What makes a requirement "testable"?

A requirement is testable if it is:
- **Specific:** "Password must be 8–16 characters" (testable) vs "Password should be strong" (not testable)
- **Measurable:** "Page loads in <2 seconds" (testable) vs "Page should be fast" (not testable)
- **Unambiguous:** Only one interpretation possible
- **Complete:** All conditions and exceptions defined

### Questions to ask during requirement analysis

For every requirement, ask:
1. What is the expected behavior?
2. What are the inputs?
3. What are the outputs?
4. What are the edge cases?
5. What happens on error?
6. What are the dependencies?
7. What are the constraints?
8. How will we verify this works?

### Requirement ambiguity example

**Bad requirement:** "The system should be user-friendly."
- Not testable — what does "user-friendly" mean?
- Can't write a test case for it

**Good requirement:** "Users can complete checkout in ≤3 steps. Error messages display in red text below the relevant field."
- Testable — can verify step count, check error message placement and color

## 4.5 Identifying Test Scenarios

### Techniques for scenario identification

1. **Requirement-based:** Derive scenarios directly from requirements
2. **Use case based:** Use cases define actor-goal flows
3. **Business process based:** Follow real business workflows
4. **Risk-based:** Focus on high-risk areas
5. **Experience-based:** Use past bugs and domain knowledge

### Example — E-commerce "Add to Cart" Feature

**Requirement:** "User can add products to cart. Cart shows item count. User can update quantity. User can remove items."

**Test scenarios:**
1. Add single product to empty cart
2. Add multiple products to cart
3. Add same product twice (quantity increases)
4. Update quantity of item in cart
5. Remove item from cart
6. Cart count updates correctly
7. Cart persists after page refresh
8. Cart persists after logout/login (if required)
9. Cart with maximum quantity limit
10. Add product with special characters in name
11. Add product while offline
12. Add product during flash sale (high concurrency)
13. Cart total calculation accuracy
14. Cart with expired products
15. Cart across multiple browser tabs

## 4.6 Writing Test Cases — Complete Guide

### Test Case Structure

```
Test Case ID: TC_LOGIN_001
Title: Verify login with valid credentials
Module: Authentication
Priority: High
Type: Positive
Preconditions:
  - User account exists with email "test@example.com" and password "Test@123"
  - User is on the login page
Test Steps:
  1. Enter "test@example.com" in email field
  2. Enter "Test@123" in password field
  3. Click "Login" button
Expected Result:
  - User is redirected to dashboard
  - Welcome message displays user's name
  - Session is created
Test Data: test@example.com / Test@123
Status: Pass/Fail/Blocked
Actual Result: [filled during execution]
```

### Test Case Writing Best Practices

1. **One test case = one verification point** — don't combine multiple checks
2. **Clear, unambiguous steps** — anyone should be able to execute it
3. **Specific expected results** — not "page works correctly" but "user sees dashboard with welcome message"
4. **Include negative cases** — invalid inputs, error handling
5. **Use real test data** — not "test data" but actual values
6. **Make it maintainable** — avoid referencing UI elements that change frequently
7. **Version control** — test cases should be versioned like code

### Positive vs Negative Test Cases

| Aspect | Positive Test Case | Negative Test Case |
|---|---|---|
| Purpose | Verify correct behavior with valid inputs | Verify error handling with invalid inputs |
| Example | Login with correct credentials | Login with wrong password |
| Expected result | Success | Appropriate error message, no crash |

**Both are essential.** Positive cases verify features work. Negative cases verify the system handles mistakes gracefully.

### Boundary Test Cases

Test values at the edges of valid ranges — where bugs most commonly hide.

**Example:** Password must be 8–16 characters.

| Test Case | Input | Expected |
|---|---|---|
| Below minimum | 7 characters | Error: "Password must be at least 8 characters" |
| At minimum | 8 characters | Success |
| Just above minimum | 9 characters | Success |
| Just below maximum | 15 characters | Success |
| At maximum | 16 characters | Success |
| Above maximum | 17 characters | Error: "Password must be at most 16 characters" |

**Why boundaries matter:** Developers often write `if (length < 8)` instead of `if (length <= 8)` — off-by-one errors. Boundary testing catches these.

## 4.7 Test Data Preparation

### Types of Test Data

- **Valid data:** Correct format, expected values
- **Invalid data:** Wrong format, boundary violations
- **Boundary data:** Min-1, min, min+1, max-1, max, max+1
- **Special characters:** `!@#$%^&*()`, emojis, Unicode
- **Large data:** Maximum field length, large files
- **Empty/null:** Missing values, empty strings

### Test Data Strategies

1. **Manual creation:** Enter data by hand for each test
2. **Seed data:** Pre-populated database scripts
3. **Data factories:** Programmatic data generation
4. **Synthetic data:** Generated realistic-looking data
5. **Production data (anonymized):** Real data with PII removed

### Example Test Data for Registration Form

| Field | Valid | Invalid | Boundary |
|---|---|---|---|
| Email | user@example.com | invalid-email, user@, @example.com | 254 chars (max), 5 chars (min) |
| Password | Secure@123 | password (no special char), 12345678 | 7 chars, 8 chars, 16 chars, 17 chars |
| Phone | +1234567890 | abc, 123 | 10 digits, 15 digits |
| Name | John Doe | (empty), <script>, 256 chars | 1 char, 255 chars |

## 4.8 Test Environment

### What is a test environment?

A configured setup that mimics production for testing purposes. Includes:
- Application build (specific version)
- Database (with test data)
- Server/infrastructure
- Third-party services (test/sandbox mode)
- Network configuration
- Browser/device configurations

### Environment Types

| Environment | Purpose | Data |
|---|---|---|
| **Dev** | Developer testing | Synthetic |
| **QA/Staging** | QA testing | Synthetic or anonymized |
| **UAT** | User acceptance | Production-like |
| **Production** | Live users | Real |

### Environment Challenges

- **Data synchronization:** Keeping test data consistent across environments
- **Configuration drift:** Staging config differs from production
- **Third-party dependencies:** Payment gateways, email services in test mode
- **Parallel testing:** Multiple testers need isolated data

## 4.9 Test Execution Reports

### What to include

- Test execution summary (total, passed, failed, blocked)
- Defects found (by severity)
- Test coverage achieved
- Blockers and issues
- Recommendations
- Sign-off

### Example Test Execution Report

```
Test Execution Report — Login Module
Date: 2024-01-15
Build: v2.3.1
Tester: John Doe

Summary:
- Total Test Cases: 45
- Executed: 45
- Passed: 40
- Failed: 3
- Blocked: 2
- Not Executed: 0

Defects Found: 3
- BUG-001: Login fails with SSO (Severity: High)
- BUG-002: Error message not displayed on wrong password (Severity: Medium)
- BUG-003: Session timeout too short (Severity: Low)

Blocked Test Cases:
- TC-042: Login with expired token (blocked by BUG-001)
- TC-043: Login after password reset (blocked by BUG-002)

Coverage: 100% of login test cases executed
Recommendation: NOT READY for release — 1 high severity defect open
```

## 4.10 Module 4 — Exercises

1. Write 5 test cases for a "forgot password" feature (include positive, negative, boundary).
2. Create test data for testing a file upload feature (valid and invalid).
3. Explain the difference between smoke and sanity testing with a real example.
4. A requirement says "The system should be fast." Rewrite it to be testable.
5. List 10 test scenarios for a "search" feature in an e-commerce site.

---
# MODULE 5: TEST DOCUMENTATION

Test documentation is the backbone of professional QA. It ensures consistency, traceability, knowledge sharing, and accountability. In regulated industries (healthcare, finance, aviation), documentation is legally required.

## 5.1 Why Test Documentation Matters

- **Consistency:** Anyone can execute tests the same way
- **Traceability:** Link requirements → test cases → defects → coverage
- **Knowledge transfer:** New team members can onboard quickly
- **Audit trail:** Proof that testing was performed (for compliance)
- **Metrics:** Track progress, quality, and coverage over time
- **Accountability:** Clear record of what was tested and what wasn't

## 5.2 Test Strategy

### What is it?

A high-level document defining the overall testing approach for an organization or project. It answers: *How will we approach testing?* It's usually created once per organization or major project and applies across projects.

### Structure

```markdown
# Test Strategy — [Organization/Project Name]

## 1. Overview
- Purpose
- Scope
- Audience

## 2. Test Objectives
- What we want to achieve
- Quality goals

## 3. Test Approach
- Testing types (functional, non-functional)
- Testing levels (unit, integration, system, UAT)
- Manual vs automation ratio
- Tools to be used

## 4. Test Environments
- Dev, QA, Staging, Production
- Environment setup and data

## 5. Entry and Exit Criteria
- When testing can start
- When testing is complete

## 6. Risk Management
- Identified risks
- Mitigation strategies

## 7. Roles and Responsibilities
- Who does what

## 8. Automation Strategy
- What to automate
- Framework selection
- CI/CD integration

## 9. Defect Management
- Process for reporting, tracking, resolving

## 10. Metrics and Reporting
- What to measure
- How to report
```

### Example Test Strategy (E-commerce Company)

```markdown
# Test Strategy — E-commerce Platform

## Test Approach
- Functional testing: Manual for new features, automated for regression
- Non-functional: Performance (JMeter), Security (OWASP ZAP), Usability (manual)
- API testing: Automated with Postman/Newman
- Database testing: Manual SQL validation

## Automation Ratio
- Target: 70% regression automated, 30% exploratory manual

## Tools
- Test management: Jira + Zephyr
- API testing: Postman, Newman
- UI automation: Playwright
- Performance: k6
- Security: OWASP ZAP

## Environments
- Dev: Developer testing
- QA: Full regression, integration
- Staging: UAT, performance, security
- Production: Smoke testing only

## Entry Criteria
- Code review complete
- Unit tests passing (>80% coverage)
- Build deployed to QA environment
- Test data ready

## Exit Criteria
- All P0/P1 defects resolved
- All test cases executed
- Regression suite passing
- Performance meets SLA
- Security scan clean
- UAT sign-off received
```

## 5.3 Test Plan

### What is it?

A detailed document specific to a project or release that defines *what* will be tested, *when*, *by whom*, and *how*. It's a schedule-driven document derived from the test strategy.

### Structure

```markdown
# Test Plan — [Project/Release Name]

## 1. Introduction
- Purpose
- Scope (in scope, out of scope)
- References

## 2. Test Items
- Features/modules to be tested
- Requirements to be verified

## 3. Features to be Tested
- Detailed list of functionality

## 4. Features NOT to be Tested
- Explicit exclusions with justification

## 5. Approach
- Testing types and levels
- Manual vs automation
- Test design techniques

## 6. Test Deliverables
- Test plan, test cases, test data
- Test execution reports
- Defect reports
- Test summary report

## 7. Schedule
- Timeline with milestones
- Dependencies

## 8. Environment
- Hardware, software, network
- Test data requirements

## 9. Roles and Responsibilities
- Test lead, testers, developers, PM

## 10. Risks and Mitigation
- Identified risks
- Contingency plans

## 11. Entry and Exit Criteria
- When testing starts
- When testing ends

## 12. Suspension and Resumption Criteria
- When testing pauses
- When it resumes
```

### Example Test Plan (Login Feature Release)

```markdown
# Test Plan — Login Feature v2.0

## Scope
IN SCOPE:
- Username/password login
- SSO (Google, Microsoft)
- Password reset
- Remember me
- Account lockout
- MFA (if enabled)

OUT OF SCOPE:
- Profile management (separate release)
- Email notifications (covered by notification module)

## Test Items
- Login page UI
- Authentication API
- Session management
- Password reset flow
- SSO integration

## Schedule
- Test case development: Jan 10-14
- Test environment setup: Jan 12-15
- Test execution: Jan 16-22
- Regression: Jan 23-24
- UAT: Jan 25-26
- Release: Jan 29

## Entry Criteria
- All stories moved to "Done"
- Code merged to release branch
- Build deployed to QA
- Test data ready

## Exit Criteria
- All test cases executed
- 0 open P0/P1 defects
- <5 open P2 defects (accepted risk)
- Performance test passed
- Security scan clean
- UAT sign-off
```

## 5.4 Test Scenario

### What is it?

A high-level description of "what to test" — a one-line or short paragraph describing a functionality aspect. It's more detailed than a requirement but less detailed than a test case.

### Structure

```markdown
Scenario ID: SCN_LOGIN_001
Title: Verify user can login with valid credentials
Module: Authentication
Priority: High
Type: Positive
Description: User enters correct email and password and successfully logs in
```

### Example Test Scenarios (Registration Feature)

| ID | Title | Priority | Type |
|---|---|---|---|
| SCN_REG_001 | Register with valid email and password | High | Positive |
| SCN_REG_002 | Register with existing email | High | Negative |
| SCN_REG_003 | Register with invalid email format | High | Negative |
| SCN_REG_004 | Register with weak password | Medium | Negative |
| SCN_REG_005 | Register with all special characters in name | Medium | Boundary |
| SCN_REG_006 | Register and verify email | High | Positive |
| SCN_REG_007 | Register without email verification | Medium | Edge case |
| SCN_REG_008 | Register with concurrent requests (race condition) | Low | Edge case |

## 5.5 Test Case

### What is it?

The most detailed test artifact — step-by-step instructions for executing a specific test scenario.

### Fields

| Field | Description | Example |
|---|---|---|
| Test Case ID | Unique identifier | TC_REG_001 |
| Title | What is being tested | Verify registration with valid data |
| Module | Which module | Registration |
| Priority | How important | High/Medium/Low |
| Type | Positive/Negative/Boundary/Regression | Positive |
| Preconditions | What must be true before test | User not already registered |
| Test Steps | Numbered steps | 1. Navigate to /register 2. Enter email... |
| Test Data | Specific values | email: test@new.com, password: Test@123 |
| Expected Result | What should happen | Success message, redirect to dashboard |
| Actual Result | What actually happened | [filled during execution] |
| Status | Pass/Fail/Blocked | Pass |
| Severity | If failed, how severe | — |

### Example Test Case (Detailed)

```markdown
Test Case ID: TC_REG_001
Title: Verify user registration with valid email and password
Module: User Registration
Priority: High
Type: Positive
Preconditions:
  - User is on the registration page
  - Email "newuser@example.com" is not already registered
  - Password "Secure@123" meets all requirements

Test Steps:
  1. Navigate to https://app.example.com/register
  2. Enter "New User" in the Full Name field
  3. Enter "newuser@example.com" in the Email field
  4. Enter "Secure@123" in the Password field
  5. Enter "Secure@123" in the Confirm Password field
  6. Check the "I agree to Terms" checkbox
  7. Click the "Register" button

Expected Result:
  - Registration successful message displayed
  - User redirected to email verification page
  - Verification email sent to newuser@example.com
  - User record created in database with status "pending_verification"

Test Data:
  - Full Name: New User
  - Email: newuser@example.com
  - Password: Secure@123

Actual Result: [To be filled during execution]
Status: [To be filled during execution]
```

## 5.6 Test Data

### What is it?

Specific values used to execute test cases. Can be embedded in test cases or maintained separately.

### Test Data Document Structure

```markdown
# Test Data — Registration Module

## Valid Data
| Scenario | Email | Password | Name |
|---|---|---|---|
| Standard | user1@test.com | Pass@123 | John Doe |
| Max length | a@b.co | A@1234567890123456 | [255 chars] |
| Special chars | user+tag@test.com | P@ss!#$% | O'Brien |

## Invalid Data
| Scenario | Email | Password | Name | Expected Error |
|---|---|---|---|---|
| Invalid email | notanemail | Pass@123 | John | "Invalid email format" |
| Weak password | user@test.com | password | John | "Password too weak" |
| Empty name | user@test.com | Pass@123 | (empty) | "Name is required" |
| SQL injection | ' OR 1=1-- | Pass@123 | John | "Invalid input" |
| XSS attempt | user@test.com | Pass@123 | <script>alert(1)</script> | "Invalid characters" |
```

## 5.7 Test Suite

### What is it?

A collection of related test cases grouped together for organized execution. Can be by module, feature, type, or priority.

### Example Test Suite Structure

```
Test Suite: Login Module — Regression
├── TC_LOGIN_001: Valid login
├── TC_LOGIN_002: Invalid password
├── TC_LOGIN_003: Non-existent user
├── TC_LOGIN_004: Empty fields
├── TC_LOGIN_005: SQL injection attempt
├── TC_LOGIN_006: Session timeout
├── TC_LOGIN_007: Remember me
├── TC_LOGIN_008: Concurrent login
└── TC_LOGIN_009: SSO login
```

### Test Suite Types

- **Smoke Suite:** Critical tests for build validation
- **Regression Suite:** All tests for regression
- **Sanity Suite:** Focused tests for specific fix
- **Feature Suite:** All tests for a specific feature
- **Priority Suite:** High-priority tests only

## 5.8 Test Execution Report

### What is it?

A report documenting the results of test execution — what was tested, what passed, what failed, what was blocked.

### Structure

```markdown
# Test Execution Report — [Release/Module]

## Summary
- Date: [Date]
- Build: [Version]
- Tester: [Name]
- Environment: [QA/Staging]

## Results
| Metric | Count |
|---|---|
| Total Test Cases | 150 |
| Executed | 145 |
| Passed | 138 |
| Failed | 5 |
| Blocked | 2 |
| Not Executed | 5 |
| Pass Rate | 95.2% |

## Defects Found
| Bug ID | Title | Severity | Status |
|---|---|---|---|
| BUG-001 | Login fails with SSO | High | Open |
| BUG-002 | Error message not shown | Medium | Fixed |
| BUG-003 | Session timeout too short | Low | Open |

## Blocked Test Cases
- TC-042: Blocked by BUG-001
- TC-043: Blocked by BUG-002

## Coverage
- Requirements covered: 45/50 (90%)
- Test cases executed: 145/150 (96.7%)

## Recommendations
- NOT READY for release — 1 high severity defect open
- Recommend fix and retest before release
```

## 5.9 Defect/Bug Report

### What is it?

A detailed report documenting a defect found during testing. This is the primary communication tool between testers and developers.

### Professional Bug Report Template

```markdown
# Bug Report

## Bug ID: BUG-2024-001
## Title: [Short, descriptive title]
## Severity: [Critical/High/Medium/Low]
## Priority: [P0/P1/P2/P3]
## Status: [New/Open/In Progress/Fixed/Verified/Closed]
## Module: [Which module/feature]
## Build: [Version where bug found]
## Environment: [OS, Browser, Device]

## Description
[Clear description of the bug]

## Steps to Reproduce
1. [Step 1]
2. [Step 2]
3. [Step 3]

## Expected Result
[What should happen]

## Actual Result
[What actually happens]

## Test Data
[Specific data used]

## Screenshots/Videos
[Attachments]

## Additional Information
[Any other relevant details]
```

### Example Bug Report (Realistic)

```markdown
# Bug Report

Bug ID: BUG-2024-015
Title: Discount code SAVE10 not applied to cart total
Severity: High
Priority: P1
Status: Open
Module: Shopping Cart / Checkout
Build: v2.3.1
Environment: Chrome 120, Windows 11, Staging

## Description
When a user applies the discount code "SAVE10" at checkout, the 10% discount is not reflected in the cart total. The code is accepted (no error message) but the price remains unchanged.

## Steps to Reproduce
1. Log in as testuser@example.com
2. Add product "Wireless Mouse" (price: $50.00) to cart
3. Go to checkout page
4. Enter discount code "SAVE10" in the promo code field
5. Click "Apply"

## Expected Result
- Cart total should be $45.00 (10% discount applied)
- Discount line item should appear showing "-$5.00"
- Success message: "Discount applied successfully"

## Actual Result
- Cart total remains $50.00
- No discount line item appears
- Success message shows "Discount applied" but price unchanged
- No error in browser console

## Test Data
- User: testuser@example.com / Test@123
- Product: Wireless Mouse ($50.00)
- Discount code: SAVE10

## Screenshots
[screenshot-1.png: Cart page showing $50.00 total after applying code]
[screenshot-2.png: Network tab showing API response with discount: 0]

## Additional Information
- Issue started after v2.3.0 deployment
- Works correctly in v2.2.9
- API response shows "discount_applied: true" but "discount_amount: 0"
```

## 5.10 RTM (Requirement Traceability Matrix)

### What is it?

A table that maps requirements to test cases to defects. Ensures every requirement is tested and every test case traces back to a requirement.

### Structure

| Req ID | Requirement | Test Case IDs | Defects | Status |
|---|---|---|---|---|
| REQ-001 | User can login with email/password | TC-001, TC-002, TC-003 | BUG-001 | Partial |
| REQ-002 | User can reset password | TC-010, TC-011, TC-012 | — | Pass |
| REQ-003 | User can login with SSO | TC-020, TC-021 | BUG-015 | Fail |

### Why it matters

- **Coverage verification:** Proves all requirements are tested
- **Impact analysis:** When a requirement changes, identify affected test cases
- **Audit compliance:** Demonstrates thorough testing for regulated industries
- **Gap identification:** Find requirements with no test coverage

## 5.11 Test Summary Report

### What is it?

A final report summarizing the entire testing effort for a release — what was tested, results, quality assessment, and release recommendation.

### Structure

```markdown
# Test Summary Report — Release v2.3.1

## Executive Summary
- Release: v2.3.1
- Testing period: Jan 10-29, 2024
- Testers: 3
- Overall quality: GOOD (with conditions)

## Scope
- Modules tested: Login, Registration, Shopping Cart, Checkout, Profile
- Test cases: 450 total, 445 executed
- Defects: 23 found, 21 fixed, 2 deferred

## Results by Module
| Module | Test Cases | Pass | Fail | Defects | Status |
|---|---|---|---|---|---|
| Login | 45 | 42 | 3 | 3 | Pass with issues |
| Registration | 60 | 58 | 2 | 2 | Pass |
| Shopping Cart | 120 | 115 | 5 | 5 | Pass with issues |
| Checkout | 100 | 95 | 5 | 5 | Pass with issues |
| Profile | 120 | 118 | 2 | 2 | Pass |

## Defect Summary
- Critical: 0
- High: 2 (both fixed)
- Medium: 8 (6 fixed, 2 deferred)
- Low: 13 (all fixed or accepted)

## Non-Functional Testing
- Performance: PASS (avg response <1.5s, 5000 concurrent users)
- Security: PASS (OWASP scan clean)
- Compatibility: PASS (Chrome, Firefox, Safari, Edge)

## Recommendations
- READY for release with 2 deferred medium defects
- Deferred defects scheduled for v2.3.2
- Recommend monitoring payment gateway after release

## Sign-off
- QA Lead: [Name] — Approved
- Product Owner: [Name] — Approved
- Release Manager: [Name] — Approved
```

## 5.12 Test Closure Report

### What is it?

A document created at the end of testing that summarizes lessons learned, metrics, and recommendations for future projects.

### Structure

```markdown
# Test Closure Report — Project Phoenix

## Project Summary
- Duration: 6 months
- Team: 3 testers, 5 developers
- Modules: 8
- Releases: 4

## Testing Metrics
- Total test cases: 1200
- Test cases executed: 1180 (98.3%)
- Defects found: 145
- Defects fixed: 140
- Defects deferred: 5
- Defect density: 12.3 per 1000 LOC

## Lessons Learned
1. Early requirement involvement reduced defects by 30%
2. Automated regression suite saved 40 hours per release
3. Exploratory testing found 15% of defects not covered by scripts
4. Test environment instability caused 20% of delays

## Recommendations for Future
- Invest in test environment automation
- Increase automation coverage for critical paths
- Implement shift-left testing earlier
- Improve defect triage process

## Archive
- Test plans, test cases, reports stored in [location]
- Retention: 2 years (compliance requirement)
```

## 5.13 Module 5 — Exercises

1. Create a test plan for a "user profile" feature release.
2. Write a test scenario list for a "product search" feature.
3. Create an RTM for 3 requirements with 5 test cases each.
4. Write a bug report for a hypothetical login bug.
5. What information would you include in a test closure report that isn't in a summary report?

---
# MODULE 6: TEST CASE DESIGN TECHNIQUES

Test case design techniques are systematic methods for selecting test data and scenarios. They help you cover more ground with fewer test cases — critical because exhaustive testing is impossible.

## 6.1 Equivalence Partitioning (EP)

### What is it?

Dividing the input domain into partitions (groups) where all values in a partition are expected to be treated the same way by the software. You test one representative value from each partition.

### Why is it required?

Testing every possible input is impossible. EP reduces thousands of inputs to a handful of representative cases.

### When to use it

- Input fields with ranges or categories
- Any input that can be classified into groups

### Step-by-step application

1. Identify the input parameter
2. Divide into valid and invalid partitions
3. Select one representative value from each partition
4. Create test cases for each representative

### Example — Age Field (must be 18–60)

| Partition | Range | Representative | Expected |
|---|---|---|---|
| Valid | 18–60 | 30 | Accepted |
| Invalid (too young) | <18 | 10 | Rejected |
| Invalid (too old) | >60 | 70 | Rejected |
| Boundary | Exactly 18 | 18 | Accepted |
| Boundary | Exactly 60 | 60 | Accepted |

### Common mistakes

- Not identifying all partitions (e.g., missing negative numbers)
- Testing only valid partitions, ignoring invalid
- Assuming partitions are independent when they interact

---

## 6.2 Boundary Value Analysis (BVA)

### What is it?

Testing values at the boundaries of input partitions — just below, at, and just above the boundary. Defects cluster at boundaries because developers make off-by-one errors.

### Why is it required?

Boundary conditions are where bugs most commonly occur. A condition like `if (age >= 18)` vs `if (age > 18)` differs only at the boundary.

### When to use it

- Numeric ranges
- String length limits
- Date ranges
- Any input with min/max constraints

### Step-by-step application

1. Identify the boundary values
2. Test: min-1, min, min+1, max-1, max, max+1
3. For each boundary, create test cases

### Example — Password Field (8–16 characters)

| Test Value | Length | Expected |
|---|---|---|
| "Abc123!" | 7 | Reject (too short) |
| "Abc1234!" | 8 | Accept (at min) |
| "Abc12345!" | 9 | Accept (just above min) |
| "Abc123456789012" | 15 | Accept (just below max) |
| "Abc1234567890123" | 16 | Accept (at max) |
| "Abc12345678901234" | 17 | Reject (too long) |

### Common mistakes

- Only testing the boundary itself, not just below/above
- Forgetting boundary on both min and max
- Not testing non-numeric boundaries (e.g., empty string)

---

## 6.3 Decision Table Testing

### What is it?

A table that maps combinations of conditions to expected actions. Used when logic has multiple conditions that interact.

### Why is it required?

When multiple conditions affect the outcome, testing all combinations manually is error-prone. Decision tables make the logic explicit.

### When to use it

- Complex business rules with multiple conditions
- Approval workflows
- Pricing/discount logic
- Any IF-THEN-ELSE logic with multiple branches

### Step-by-step application

1. Identify all conditions (inputs)
2. Identify all possible actions (outputs)
3. Create a table with all condition combinations
4. Mark which actions apply for each combination
5. Create test cases for each unique combination

### Example — Loan Approval

**Conditions:**
- C1: Credit score > 700?
- C2: Income > $50k?
- C3: Debt-to-income < 40%?

**Actions:**
- A1: Approve loan
- A2: Approve with higher interest
- A3: Reject loan
- A4: Request more info

| C1 | C2 | C3 | A1 | A2 | A3 | A4 |
|---|---|---|---|---|---|---|
| Y | Y | Y | X | | | |
| Y | Y | N | | X | | |
| Y | N | Y | | X | | |
| Y | N | N | | | X | |
| N | Y | Y | | X | | |
| N | Y | N | | | X | |
| N | N | Y | | | | X |
| N | N | N | | | X | |

Each row is a test case.

### Common mistakes

- Missing condition combinations
- Not handling "don't care" conditions
- Conflicting actions for same combination

---

## 6.4 State Transition Testing

### What is it?

Testing how the software behaves as it transitions between states. Used for systems with defined states and transitions.

### Why is it required?

Many systems have stateful behavior — order status, user account status, workflow stages. Invalid transitions can cause bugs.

### When to use it

- Order status workflows (pending → confirmed → shipped → delivered)
- User account states (active → suspended → deleted)
- Multi-step wizards
- Any system with state machines

### Step-by-step application

1. Identify all states
2. Identify all valid transitions
3. Identify all invalid transitions
4. Create test cases for each transition
5. Test state-dependent behavior

### Example — Order Status

**States:** Pending → Confirmed → Processing → Shipped → Delivered → Cancelled

**Valid transitions:**
- Pending → Confirmed
- Pending → Cancelled
- Confirmed → Processing
- Processing → Shipped
- Shipped → Delivered

**Invalid transitions:**
- Delivered → Pending (can't go back)
- Cancelled → Confirmed (can't reactivate)
- Pending → Delivered (skip states)

**Test cases:**
- Verify each valid transition works
- Verify each invalid transition is rejected
- Verify state-dependent UI (e.g., "Cancel" button only on Pending/Confirmed)

### Mermaid Diagram — Order State Machine

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Confirmed : confirm
    Pending --> Cancelled : cancel
    Confirmed --> Processing : process
    Confirmed --> Cancelled : cancel
    Processing --> Shipped : ship
    Shipped --> Delivered : deliver
    Delivered --> [*]
    Cancelled --> [*]
```

### Common mistakes

- Not testing invalid transitions
- Assuming states are independent
- Not testing state persistence (refresh, logout/login)

---

## 6.5 Use Case Testing

### What is it?

Testing based on use cases — actor-goal interactions that describe how users interact with the system.

### Why is it required?

Use cases represent real user scenarios. Testing them ensures the system works for actual user goals.

### When to use it

- When use cases are defined in requirements
- For E2E testing
- For validating user workflows

### Step-by-step application

1. Identify actors (users, admin, system)
2. Identify use cases (goals)
3. For each use case, identify:
   - Basic flow (happy path)
   - Alternative flows
   - Exception flows
4. Create test cases for each flow

### Example — "Place Order" Use Case

**Actor:** Customer
**Goal:** Place an order for products

**Basic Flow:**
1. Customer adds products to cart
2. Customer goes to checkout
3. Customer enters shipping address
4. Customer selects payment method
5. Customer confirms order
6. System confirms order and sends email

**Alternative Flow:**
- Customer has saved address → skip step 3
- Customer has saved payment → skip step 4

**Exception Flows:**
- Payment fails → show error, allow retry
- Product out of stock → notify, suggest alternative
- Session expires → prompt re-login

### Common mistakes

- Only testing basic flow, ignoring alternatives/exceptions
- Not testing actor permissions (can admin do this?)
- Not testing use case preconditions

---

## 6.6 Error Guessing

### What is it?

Using experience, intuition, and domain knowledge to guess where bugs might be and create test cases for those scenarios.

### Why is it required?

Complements systematic techniques. Experienced testers know common bug patterns.

### When to use it

- After systematic techniques are exhausted
- For exploratory testing
- For known problematic areas

### Common Error Guessing Scenarios

- Null/empty inputs
- Very long inputs
- Special characters
- Concurrent access
- Race conditions
- Boundary values
- Error message handling
- Session timeout during operation
- Network failures mid-operation
- Browser back/forward during multi-step process

### Example — Error Guessing for "File Upload"

- Upload file with no extension
- Upload file with double extension (file.exe.jpg)
- Upload file larger than limit
- Upload file with same name as existing
- Upload during slow network
- Upload then immediately close browser
- Upload corrupted file
- Upload file with malicious content (e.g., script in filename)

### Common mistakes

- Relying only on error guessing (not systematic)
- Not documenting guesses for future reference
- Forgetting to retest after fixes

---

## 6.7 Pairwise Testing (All-Pairs Testing)

### What is it?

Testing all pairs of parameter values. Instead of testing all possible combinations (which grows exponentially), test every pair of values at least once.

### Why is it required?

For systems with many parameters, full combination testing is impossible. Pairwise testing provides high coverage with dramatically fewer test cases.

### When to use it

- Configuration testing (browser + OS + resolution)
- Form testing with multiple fields
- Any system with multiple interacting parameters

### Step-by-step application

1. Identify parameters and their values
2. Calculate all possible combinations (usually too many)
3. Use pairwise algorithm to select minimal set covering all pairs
4. Create test cases for selected combinations

### Example — Browser/OS/Resolution Testing

**Parameters:**
- Browser: Chrome, Firefox, Safari, Edge (4 values)
- OS: Windows, macOS, Linux (3 values)
- Resolution: 1920x1080, 1366x768, 375x667 (3 values)

**Full combinations:** 4 × 3 × 3 = 36 test cases

**Pairwise:** ~12-15 test cases cover all pairs

### Tools

- PICT (Microsoft)
- AllPairs
- Hexawise
- Testers can manually create pairwise tables

### Common mistakes

- Not including all parameter values
- Assuming pairwise covers all bugs (it doesn't — 3-way+ interactions may be missed)
- Not prioritizing which parameters matter most

---

## 6.8 Cause-Effect Graphing

### What is it?

A technique that maps causes (inputs/conditions) to effects (outputs/actions) using a graph, then converts to decision tables for test case generation.

### Why is it required?

Complex business logic with many interacting conditions is hard to visualize. Cause-effect graphs make dependencies explicit.

### When to use it

- Complex business rules
- Systems with many conditions and outcomes
- When decision tables become too large

### Step-by-step application

1. Identify causes (inputs, conditions)
2. Identify effects (outputs, actions)
3. Draw graph showing relationships
4. Convert to decision table
5. Create test cases

### Example — Insurance Claim Processing

**Causes:**
- C1: Policy is active
- C2: Claim amount > $10,000
- C3: Claim filed within 30 days
- C4: Documentation complete

**Effects:**
- E1: Auto-approve
- E2: Manual review
- E3: Reject
- E4: Request more info

**Graph relationships:**
- C1 AND C3 AND C4 → E1 (if amount ≤ $10k) or E2 (if > $10k)
- NOT C1 → E3
- NOT C3 → E3
- NOT C4 → E4

### Common mistakes

- Not identifying all causes/effects
- Incorrect logical relationships
- Not handling mutually exclusive causes

---

## 6.9 Risk-Based Testing

### What is it?

Prioritizing testing efforts based on risk — the probability of failure times the impact of failure. High-risk areas get more testing; low-risk areas get less.

### Why is it required?

Testing time is limited. Risk-based testing ensures the most important things are tested first and most thoroughly.

### When to use it

- Always — it's a fundamental principle
- Especially when time is limited
- For release prioritization

### Step-by-step application

1. Identify risks (what could go wrong)
2. Assess probability (how likely)
3. Assess impact (how severe)
4. Calculate risk score (probability × impact)
5. Prioritize test cases by risk score
6. Execute high-risk tests first

### Example — E-commerce Release

| Feature | Probability | Impact | Risk Score | Priority |
|---|---|---|---|---|
| Payment processing | High | Critical | 9 | P0 |
| User login | Medium | High | 6 | P1 |
| Product search | Low | Medium | 3 | P2 |
| Wishlist | Low | Low | 1 | P3 |

**Result:** Test payment first, thoroughly. Wishlist last, minimally.

### Risk Assessment Matrix

```
Impact
  ↑
5 | High Risk  | High Risk  | Medium Risk |
4 | High Risk  | Medium Risk| Low Risk    |
3 | Medium Risk| Low Risk   | Low Risk    |
2 | Low Risk   | Low Risk   | Low Risk    |
1 | Low Risk   | Low Risk   | Low Risk    |
  └──────────────────────────────────────→ Probability
    1    2    3    4    5
```

### Common mistakes

- Not involving stakeholders in risk assessment
- Not updating risk priorities as project evolves
- Ignoring low-probability/high-impact risks

---

## 6.10 Module 6 — Exercises

1. Apply equivalence partitioning and boundary value analysis to a "discount percentage" field (0–100).
2. Create a decision table for a "shipping cost" calculation (weight, destination, express option).
3. Design state transition tests for a "document approval" workflow.
4. For a login page with email, password, and CAPTCHA, create pairwise test cases.
5. Identify 5 risks for a "file upload" feature and prioritize them.

---
# MODULE 7: BUG AND DEFECT MANAGEMENT

## 7.1 What is a Bug/Defect?

A **bug** (or defect) is any deviation from expected behavior. It can be in code, requirements, design, or documentation.

**Types of defects:**
- **Functional:** Feature doesn't work as specified
- **UI/UX:** Visual or usability issues
- **Performance:** Slow, hangs, crashes
- **Security:** Vulnerabilities
- **Compatibility:** Works in one browser but not another
- **Data:** Incorrect data stored or displayed
- **Documentation:** Requirements or specs are wrong/incomplete

## 7.2 Bug Lifecycle — Complete Flow

```mermaid
stateDiagram-v2
    [*] --> New : Bug found
    New --> Open : Bug confirmed
    Open --> In Progress : Developer assigned
    In Progress --> Fixed : Developer fixes
    Fixed --> Retest : Tester verifies
    Retest --> Closed : Fix verified
    Retest --> Reopened : Fix failed
    Reopened --> In Progress : Back to developer
    Open --> Rejected : Not a bug / Invalid
    Open --> Deferred : Won't fix now
    Open --> Duplicate : Already reported
    Open --> Blocked : Can't test
    Closed --> [*]
    Rejected --> [*]
    Deferred --> [*]
    Duplicate --> [*]
```

### Detailed Lifecycle Stages

| Stage | Who | Action | Criteria to Move Next |
|---|---|---|---|
| **New** | Tester | Bug reported | Bug confirmed as valid |
| **Open** | Tester/Lead | Bug acknowledged | Developer assigned |
| **In Progress** | Developer | Fixing the bug | Fix implemented |
| **Fixed** | Developer | Marked as fixed | Ready for retest |
| **Retest** | Tester | Verifying fix | Fix works or fails |
| **Closed** | Tester | Bug resolved | Verified, no regression |
| **Reopened** | Tester | Fix didn't work | Back to developer |
| **Rejected** | Developer/Lead | Not a bug | Justified rejection |
| **Deferred** | Lead/PM | Won't fix now | Scheduled for later |
| **Duplicate** | Tester/Lead | Already reported | Linked to original |
| **Blocked** | Tester | Can't test | Unblock dependency |

## 7.3 Severity vs Priority

This is a critical distinction that confuses many beginners.

### Severity = How bad is the bug? (Technical impact)

| Severity | Definition | Example |
|---|---|---|
| **Critical** | System crash, data loss, security breach | Database corruption, complete system failure |
| **High** | Major feature broken, no workaround | Payment fails, can't login |
| **Medium** | Feature partially broken, workaround exists | Search returns incomplete results |
| **Low** | Minor issue, cosmetic | Typo in error message, alignment issue |

### Priority = How soon should it be fixed? (Business impact)

| Priority | Definition | Example |
|---|---|---|
| **P0** | Fix immediately | Security vulnerability, data loss |
| **P1** | Fix before release | Major feature broken |
| **P2** | Fix in next release | Minor feature broken |
| **P3** | Fix when convenient | Cosmetic issue |

### Key Difference

- **Severity** is about technical impact (how much does it break the system?)
- **Priority** is about business impact (how much does it matter to the business?)

### Example Scenarios

| Scenario | Severity | Priority | Why |
|---|---|---|---|
| Typo on homepage | Low | P3 | Doesn't affect functionality |
| Login fails for all users | Critical | P0 | System unusable |
| Login fails only for users with special characters in email | High | P1 | Affects subset of users |
| Report export is slow (10s vs 2s) | Medium | P2 | Annoying but workaround exists |
| Security vulnerability in API | Critical | P0 | Exploitable, high risk |
| Security vulnerability requiring admin access | High | P2 | Lower risk, admin-only |

### Severity vs Priority Matrix

```
                    PRIORITY
              P0      P1      P2      P3
SEVERITY  Critical  Fix now  Fix now  Fix soon
          High      Fix now  Fix soon Fix later
          Medium    Fix soon Fix later Fix later
          Low       Fix later Fix later Won't fix
```

## 7.4 Bug Identification

### How testers identify bugs

1. **Test case execution:** Actual result ≠ Expected result
2. **Exploratory testing:** Unexpected behavior discovered
3. **User feedback:** Bug reports from users
4. **Automated test failures:** Test scripts fail
5. **Code review:** Issues spotted during review
6. **Monitoring/alerts:** Production errors, crashes

### What makes a good bug report?

A good bug report enables a developer to:
- Understand the problem quickly
- Reproduce the bug
- Fix the bug
- Verify the fix

**Without clear reproduction steps, a bug report is useless.**

## 7.5 Bug Reproduction

### Why reproduction matters

- Confirms the bug is real (not a fluke)
- Helps developer understand and fix it
- Enables verification after fix
- Prevents "cannot reproduce" rejections

### Reproduction Best Practices

1. **Document exact steps:** Every click, every input
2. **Note environment:** Browser, OS, version, build
3. **Capture test data:** Exact values used
4. **Record video/screenshot:** Visual proof
5. **Note timing:** When it happens (always, sometimes, once)
6. **Check dependencies:** Is it data-dependent? User-dependent? Environment-dependent?

### Example — Reproduction Steps

```
Bug: Cart total shows wrong amount after applying discount

Steps to reproduce:
1. Log in as testuser@example.com (password: Test@123)
2. Add product "Widget A" ($100) to cart
3. Add product "Widget B" ($50) to cart
4. Go to cart page
5. Apply discount code "SAVE10"
6. Observe cart total

Expected: $135.00 (10% off $150)
Actual: $150.00 (no discount applied)

Reproducibility: 100% (tested 5 times, fails every time)
Environment: Chrome 120, Windows 11, Staging v2.3.1
Test Data: testuser@example.com / Test@123, SAVE10
```

## 7.6 Bug Reporting — Best Practices

### DO:

- Use clear, descriptive titles
- Provide detailed reproduction steps
- Include expected vs actual results
- Attach screenshots/videos
- Specify environment details
- Use consistent severity/priority
- Link to requirements/test cases
- Keep bug reports updated

### DON'T:

- Report without reproduction steps
- Use vague titles ("Login broken")
- Assume developer knows context
- Report duplicates without checking
- Report non-bugs as bugs
- Forget to include test data
- Report without verifying it's actually a bug

### Bug Report Quality Checklist

- [ ] Clear title (what + where)
- [ ] Detailed steps to reproduce
- [ ] Expected result clearly stated
- [ ] Actual result clearly stated
- [ ] Environment specified
- [ ] Test data included
- [ ] Screenshots/videos attached
- [ ] Severity and priority assigned
- [ ] Linked to requirement/test case
- [ ] Reproducibility noted (always/sometimes/once)

## 7.7 Bug Verification

### Process

1. Developer fixes bug and marks as "Fixed"
2. Tester retests the exact scenario
3. If fix works → mark as "Verified" → "Closed"
4. If fix fails → mark as "Reopened"

### Verification Checklist

- [ ] Original bug scenario passes
- [ ] Related scenarios still work (no regression)
- [ ] Edge cases around the fix work
- [ ] Fix works in all relevant environments
- [ ] No new bugs introduced

## 7.8 Bug Closure

### When is a bug closed?

- Fix verified by tester
- No regression introduced
- All related test cases pass
- Stakeholder approval (if needed)

### Who closes bugs?

- Tester who reported it (most common)
- QA lead (for triaged bugs)
- Product owner (for business-critical bugs)

## 7.9 Special Bug States

### Reopened Bugs

**When:** Fix doesn't work, or fix introduces new issues.

**Process:** Tester retests → fails → reopens with comments → back to developer.

**Why bugs get reopened:**
- Incomplete fix (fixed symptom, not root cause)
- Fix introduced new bug
- Environment-specific issue not addressed
- Requirements misunderstood

### Duplicate Bugs

**When:** Same bug reported multiple times.

**Process:** Mark as duplicate, link to original bug.

**Prevention:** Search before reporting, use consistent bug titles.

### Rejected Bugs

**When:** Bug is invalid — not a bug, working as intended, or not reproducible.

**Process:** Developer/lead rejects with justification → tester reviews → agree or escalate.

**Common rejection reasons:**
- Working as designed (requirement misunderstood)
- Cannot reproduce (environment issue, user error)
- Not a bug (expected behavior)
- Duplicate
- Out of scope

### Deferred Bugs

**When:** Bug is valid but won't be fixed in current release.

**Process:** Lead/PM decides to defer → documented with reason → scheduled for future release.

**Reasons for deferral:**
- Low severity/priority
- Resource constraints
- Will be fixed in next release
- Business decision
- Technical debt accepted

### Blocked Testing

**When:** Tester cannot execute test cases due to external dependency.

**Causes:**
- Environment down
- Third-party service unavailable
- Missing test data
- Dependency on another team's deliverable
- Bug in prerequisite functionality

**Process:** Mark test cases as "Blocked" → document blocker → escalate → resume when unblocked.

## 7.10 Module 7 — Exercises

1. Write a bug report for a hypothetical "search returns no results" bug.
2. Explain severity vs priority with 3 examples.
3. A bug was fixed but retesting shows it still fails. What happens next?
4. When would you reject a bug report? Give 3 examples.
5. Create a bug lifecycle diagram for a bug that goes through reopen.

---
# MODULE 8: AUTOMATION TESTING

## 8.1 What is Automation Testing?

**Automation testing** is the use of software tools to execute test cases automatically, compare actual results with expected results, and generate reports — without human intervention for each execution.

Instead of a human clicking through a website, a script does it. The script can run the same test in 2 minutes that would take a human 30 minutes, and it can run 100 tests in parallel overnight.

## 8.2 Why Automation is Required

### Problems with manual testing at scale

- **Time-consuming:** Running 500 test cases manually takes days
- **Repetitive:** Same tests run every release
- **Error-prone:** Humans get tired, skip steps, make mistakes
- **Not feasible:** Can't test 10,000 concurrent users manually
- **Expensive:** Manual testing doesn't scale with product growth

### Benefits of automation

- **Speed:** Tests run faster than humans
- **Accuracy:** No human error
- **Repeatability:** Same test, same result, every time
- **Coverage:** Can test more scenarios
- **Regression efficiency:** Run full regression overnight
- **Early feedback:** Tests run on every code change (CI/CD)
- **Cost-effective:** Higher upfront cost, lower long-term cost

### When automation is NOT worth it

- One-time tests
- Rapidly changing requirements
- Exploratory testing
- Usability testing
- Ad-hoc testing
- Tests that require human judgment

## 8.3 Manual vs Automation Testing

| Aspect | Manual Testing | Automation Testing |
|---|---|---|
| Execution | Human performs steps | Script performs steps |
| Speed | Slow (minutes-hours) | Fast (seconds-minutes) |
| Cost | Lower upfront, higher long-term | Higher upfront, lower long-term |
| Accuracy | Prone to human error | Consistent, no human error |
| Coverage | Limited by time | Extensive, parallel execution |
| Best for | Exploratory, usability, one-time | Regression, repetitive, critical paths |
| Maintenance | Low (test cases only) | High (scripts need updating) |
| Setup time | Minimal | Significant (framework, tools) |
| When to use | New features, unclear requirements | Stable features, regression |

## 8.4 What Should Be Automated?

### Good candidates for automation

- **Regression tests:** Tests that run every release
- **Smoke tests:** Critical path validation
- **API tests:** Highly automatable, fast
- **Data-driven tests:** Same test with different data
- **Cross-browser tests:** Same test across browsers
- **Performance tests:** Load, stress (always automated)
- **Critical business logic:** Payment, calculations

### Poor candidates for automation

- **Exploratory testing:** Requires human creativity
- **Usability testing:** Requires human judgment
- **One-time tests:** ROI doesn't justify setup
- **Rapidly changing features:** Maintenance cost too high
- **Visual appearance:** Subjective, needs human eyes
- **Ad-hoc testing:** Unplanned by nature

### Automation Pyramid

```mermaid
graph TD
    A[End-to-End Tests<br/>Few, Expensive, Slow] --> B[Integration/API Tests<br/>Medium, Moderate Cost] --> C[Unit Tests<br/>Many, Cheap, Fast]
```

**Principle:** More unit tests, fewer E2E tests. E2E tests are slow and flaky; unit tests are fast and reliable.

## 8.5 Automation Testing Lifecycle

```mermaid
flowchart LR
    A[Feasibility Analysis] --> B[Test Planning] --> C[Tool Selection] --> D[Framework Design] --> E[Test Script Development] --> F[Test Execution] --> G[Reporting] --> H[Maintenance]
```

### Phase 1: Feasibility Analysis

**Questions to answer:**
- Is the application automatable? (Stable UI, testable API)
- What needs to be automated? (Regression, smoke, API)
- What tools are available?
- What's the ROI? (Setup cost vs manual cost)
- Is there skilled team?

### Phase 2: Test Planning

- Define scope (what to automate)
- Define approach (tools, framework, methodology)
- Define schedule and milestones
- Define success criteria
- Define risks

### Phase 3: Tool Selection

Consider:
- Application type (web, mobile, API, desktop)
- Team skills
- Budget
- Community support
- Integration capabilities
- Reporting features

### Phase 4: Framework Design

Decide:
- Architecture (POM, keyword-driven, data-driven)
- Folder structure
- Naming conventions
- Reporting approach
- CI/CD integration

### Phase 5: Test Script Development

- Write test scripts
- Create test data
- Implement page objects
- Add assertions
- Handle waits and synchronization

### Phase 6: Test Execution

- Run tests locally
- Run in CI/CD pipeline
- Execute in parallel
- Collect results

### Phase 7: Reporting

- Generate test reports
- Track metrics (pass rate, coverage, execution time)
- Share with stakeholders

### Phase 8: Maintenance

- Update scripts for UI changes
- Fix flaky tests
- Refactor for maintainability
- Update dependencies

## 8.6 Automation Framework

### What is a framework?

A structured set of guidelines, tools, and practices for organizing and executing automated tests. It provides reusable components, consistent structure, and maintainability.

### Framework Types

| Type | Description | Example |
|---|---|---|
| **Linear** | Simple, sequential scripts | Record and playback |
| **Modular** | Reusable functions/modules | Shared login function |
| **Data-driven** | Test data separated from scripts | Excel/CSV/JSON data files |
| **Keyword-driven** | Test steps defined by keywords | "LOGIN", "CLICK", "VERIFY" |
| **Hybrid** | Combination of above | Data-driven + POM |
| **POM** | Page Object Model | Each page = a class |

### Framework Components

- **Test scripts:** The actual test code
- **Page objects:** Classes representing pages
- **Test data:** External data files
- **Utilities:** Helper functions
- **Configuration:** Environment settings
- **Reporting:** Result generation
- **CI/CD integration:** Pipeline configuration

## 8.7 Test Scripts

### What is a test script?

Code that automates test execution — performs actions, verifies results, reports outcomes.

### Example — Selenium Test Script (Java)

```java
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class LoginTest {
    
    @Test
    public void testValidLogin() {
        WebDriver driver = new ChromeDriver();
        driver.get("https://app.example.com/login");
        
        driver.findElement(By.id("email")).sendKeys("test@example.com");
        driver.findElement(By.id("password")).sendKeys("Test@123");
        driver.findElement(By.id("loginBtn")).click();
        
        // Wait for redirect
        Thread.sleep(2000);
        
        // Verify dashboard is displayed
        String currentUrl = driver.getCurrentUrl();
        Assert.assertTrue(currentUrl.contains("/dashboard"), 
            "User should be redirected to dashboard");
        
        driver.quit();
    }
}
```

### Example — Playwright Test Script (JavaScript)

```javascript
import { test, expect } from '@playwright/test';

test('user can login with valid credentials', async ({ page }) => {
  await page.goto('https://app.example.com/login');
  
  await page.fill('#email', 'test@example.com');
  await page.fill('#password', 'Test@123');
  await page.click('#loginBtn');
  
  // Wait for navigation
  await page.waitForURL('**/dashboard');
  
  // Verify dashboard
  await expect(page.locator('h1')).toContainText('Dashboard');
  await expect(page.locator('.welcome-message')).toBeVisible();
});
```

## 8.8 Assertions

### What is an assertion?

A check that verifies actual results match expected results. If assertion fails, test fails.

### Types of Assertions

| Type | Purpose | Example |
|---|---|---|
| **Equality** | Verify values are equal | `assertEquals(actual, expected)` |
| **Boolean** | Verify condition is true/false | `assertTrue(condition)` |
| **Null/Not Null** | Verify null status | `assertNotNull(object)` |
| **Contains** | Verify string contains substring | `assertTrue(text.contains("Welcome"))` |
| **Visibility** | Verify element is visible | `expect(locator).toBeVisible()` |
| **Text** | Verify element text | `expect(locator).toHaveText("Login")` |

### Hard vs Soft Assertions

- **Hard assertion:** Test stops on first failure (default in most frameworks)
- **Soft assertion:** Test continues, collects all failures, reports at end

**Example:**
```javascript
// Hard assertion — stops on first failure
expect(page.locator('#error')).toBeVisible();

// Soft assertion — continues, reports all failures
await expect.soft(page.locator('#error')).toBeVisible();
await expect.soft(page.locator('#message')).toContainText('Error');
```

## 8.9 Locators

### What is a locator?

A way to identify and locate web elements on a page for interaction.

### Locator Types (Selenium/Playwright)

| Locator | Syntax | Reliability | Example |
|---|---|---|---|
| **ID** | `#id` | Highest | `#email` |
| **Name** | `[name="name"]` | High | `[name="email"]` |
| **Class** | `.class` | Medium | `.login-btn` |
| **CSS Selector** | `css=selector` | Medium | `input[type="email"]` |
| **XPath** | `xpath=//tag[@attr='val']` | Medium | `//input[@id='email']` |
| **Text** | `text=Text` | Medium | `text=Login` |
| **Role** | `role=button` | High (Playwright) | `role=button[name="Login"]` |

### Best Practices

1. **Prefer ID > Name > CSS > XPath** (most stable first)
2. **Avoid brittle locators** (absolute XPath, dynamic IDs)
3. **Use data-testid attributes** for automation hooks
4. **Centralize locators** in page objects
5. **Regularly review and update locators**

### Example — Locator Hierarchy

```javascript
// Best: ID (most stable)
page.locator('#email')

// Good: Name attribute
page.locator('[name="email"]')

// OK: CSS selector
page.locator('input[type="email"]')

// Avoid: Absolute XPath (brittle)
page.locator('/html/body/div[1]/form/input[2]')

// Best practice: data-testid
page.locator('[data-testid="email-input"]')
```

## 8.10 Wait Strategies

### Why waits are critical

Web pages load asynchronously. Elements may not be immediately available. Without proper waits, tests fail intermittently (flaky).

### Wait Types

| Wait | Purpose | Example |
|---|---|---|
| **Implicit Wait** | Global wait for all elements | `driver.manage().timeouts().implicitlyWait(10, SECONDS)` |
| **Explicit Wait** | Wait for specific condition | `wait.until(elementToBeClickable(locator))` |
| **Page Load Wait** | Wait for page load complete | `wait.until(pageLoadComplete())` |
| **Custom Wait** | Wait for custom condition | `wait.until(javascriptReturnsTrue("return document.readyState === 'complete'"))` |

### Best Practices

1. **Prefer explicit waits over implicit** — more precise
2. **Use meaningful conditions** — wait for element to be clickable, not just present
3. **Set reasonable timeouts** — too short = flaky, too long = slow
4. **Avoid fixed sleeps** (`Thread.sleep()`) — use conditional waits
5. **Use Playwright's auto-waiting** — built-in, handles most cases

### Example — Wait Strategies

```javascript
// Bad: Fixed sleep (flaky)
await page.waitForTimeout(5000);

// Good: Wait for specific condition
await page.waitForSelector('#dashboard', { state: 'visible' });
await page.waitForURL('**/dashboard');
await page.waitForLoadState('networkidle');
```

## 8.11 Page Object Model (POM)

### What is POM?

A design pattern where each web page is represented by a class (Page Object). The class contains:
- Locators for elements on that page
- Methods for actions on that page
- Methods for getting data from that page

### Why POM?

- **Separation of concerns:** UI details separate from test logic
- **Reusability:** Page objects used across multiple tests
- **Maintainability:** UI changes require updating only page objects, not all tests
- **Readability:** Test code is clean and business-focused

### Example — POM Structure

```javascript
// pages/LoginPage.js
export class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#loginBtn');
    this.errorMessage = page.locator('.error-message');
  }

  async goto() {
    await this.page.goto('https://app.example.com/login');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}

// tests/login.spec.js
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('user can login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('test@example.com', 'Test@123');
  await page.waitForURL('**/dashboard');
  await expect(page.locator('h1')).toContainText('Dashboard');
});
```

## 8.12 Data-Driven Testing

### What is it?

Running the same test with multiple sets of data. Separates test logic from test data.

### Why?

- Test more scenarios without writing more code
- Easy to add new test data
- Data can be maintained by non-technical people

### Example — Data-Driven Login Test

```javascript
// test-data/login-data.json
[
  { "email": "valid@test.com", "password": "Pass@123", "expected": "success" },
  { "email": "invalid@test.com", "password": "wrong", "expected": "error" },
  { "email": "", "password": "Pass@123", "expected": "error" },
  { "email": "test@test.com", "password": "", "expected": "error" }
]

// tests/login.spec.js
import testData from '../test-data/login-data.json';

testData.forEach((data, index) => {
  test(`login test ${index + 1}`, async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', data.email);
    await page.fill('#password', data.password);
    await page.click('#loginBtn');
    
    if (data.expected === 'success') {
      await expect(page).toHaveURL(/dashboard/);
    } else {
      await expect(page.locator('.error')).toBeVisible();
    }
  });
});
```

## 8.13 Keyword-Driven Testing

### What is it?

Tests are defined using keywords that map to actions. Test cases are written in a table format with keywords like "LOGIN", "CLICK", "VERIFY".

### Example

| Test ID | Keyword | Value |
|---|---|---|
| 1 | OPEN_URL | https://app.com/login |
| 2 | INPUT_TEXT | email=test@test.com |
| 3 | INPUT_TEXT | password=Pass@123 |
| 4 | CLICK | loginBtn |
| 5 | VERIFY_URL | dashboard |
| 6 | VERIFY_TEXT | Welcome |

### Tools

- Robot Framework
- Cucumber (BDD)
- Selenium IDE

## 8.14 Hybrid Framework

### What is it?

Combines multiple framework types — typically POM + Data-Driven + Keyword-Driven.

### Example Structure

```
project/
├── pages/           # Page Objects
├── keywords/        # Keyword definitions
├── testdata/        # Data files
├── tests/           # Test scripts
├── utils/           # Utilities
├── config/          # Configuration
└── reports/         # Test reports
```

## 8.15 Parallel Execution

### What is it?

Running multiple tests simultaneously to reduce execution time.

### Why?

- 100 tests × 10 seconds = 1000 seconds sequential
- 100 tests × 10 seconds ÷ 10 parallel = 100 seconds

### How?

- **Selenium Grid:** Distributed Selenium
- **Playwright:** Built-in parallel execution
- **Cypress:** Parallel across browsers
- **Cloud services:** BrowserStack, Sauce Labs

### Example — Playwright Parallel Config

```javascript
// playwright.config.js
export default {
  workers: 4, // Run 4 tests in parallel
  fullyParallel: true,
};
```

## 8.16 Test Reporting

### What to report

- Test execution summary (pass/fail/skip)
- Execution time
- Failed test details
- Screenshots/videos on failure
- Coverage metrics
- Trends over time

### Tools

- **Allure:** Rich, interactive reports
- **Extent Reports:** HTML reports
- **HTML Reporter:** Built-in Playwright
- **JUnit XML:** Standard format for CI/CD

## 8.17 Flaky Tests

### What is a flaky test?

A test that passes sometimes and fails other times, without any code changes.

### Causes

- **Timing issues:** Insufficient waits
- **Race conditions:** Tests running in parallel interfere
- **Test data issues:** Shared data modified by other tests
- **Environment issues:** Network, server load
- **Third-party dependencies:** External services unstable
- **UI changes:** Dynamic elements, animations

### How to fix flaky tests

1. **Add proper waits** — replace fixed sleeps with conditional waits
2. **Isolate test data** — each test uses unique data
3. **Retry mechanism** — retry failed tests (last resort)
4. **Stabilize environment** — dedicated test environment
5. **Refactor tests** — simplify, reduce dependencies
6. **Root cause analysis** — don't just retry, find why

### Example — Fixing Flaky Test

```javascript
// Flaky: Fixed sleep
test('search works', async ({ page }) => {
  await page.fill('#search', 'laptop');
  await page.click('#searchBtn');
  await page.waitForTimeout(3000); // Flaky!
  await expect(page.locator('.results')).toBeVisible();
});

// Fixed: Conditional wait
test('search works', async ({ page }) => {
  await page.fill('#search', 'laptop');
  await page.click('#searchBtn');
  await page.waitForResponse(response => 
    response.url().includes('/api/search') && response.status() === 200
  );
  await expect(page.locator('.results')).toBeVisible();
});
```

## 8.18 Test Maintenance

### Why maintenance is needed

- UI changes break locators
- Requirements change → test cases change
- New features → new tests needed
- Dependencies update → compatibility issues
- Flaky tests accumulate

### Maintenance Best Practices

- **Regular review:** Weekly/monthly test suite review
- **Refactoring:** Keep code clean, DRY
- **Documentation:** Document test purposes
- **Version control:** Track changes
- **Deprecation:** Remove obsolete tests
- **Metrics:** Track flaky test rate, maintenance effort

## 8.19 Module 8 — Exercises

1. Explain when to choose manual vs automation testing with examples.
2. Write a POM class for a "product search" page.
3. Design a data-driven test for a "contact form" with 5 different scenarios.
4. Explain 3 causes of flaky tests and how to fix each.
5. Calculate time savings: 200 tests, 30 seconds each, manual vs automated (assume 2 min per test manually).

---
# MODULE 9: PROGRAMMING AND TESTING FUNDAMENTALS

Automation testers and SDETs need programming knowledge — not to become software developers, but to write test scripts, debug issues, and understand code well enough to test effectively.

## 9.1 Variables and Data Types

### Variables

A **variable** is a named container for storing data. Think of it as a labeled box.

```javascript
// JavaScript
let userName = "John";      // string
let userAge = 30;           // number
let isActive = true;        // boolean
let userEmail = null;       // null
let scores = [95, 87, 92];  // array
let user = {                // object
  name: "John",
  age: 30,
  email: "john@example.com"
};
```

```java
// Java
String userName = "John";
int userAge = 30;
boolean isActive = true;
String userEmail = null;
int[] scores = {95, 87, 92};
```

### Data Types

| Type | JavaScript | Java | Python | Example |
|---|---|---|---|---|
| String | `string` | `String` | `str` | `"hello"` |
| Integer | `number` | `int` | `int` | `42` |
| Float | `number` | `double` | `float` | `3.14` |
| Boolean | `boolean` | `boolean` | `bool` | `true` |
| Null | `null` | `null` | `None` | `null` |
| Array | `Array` | `int[]` | `list` | `[1,2,3]` |
| Object | `Object` | `Object` | `dict` | `{key: value}` |

### Why testers need this

- Understanding data types helps write test data
- Knowing how variables work helps debug test scripts
- Understanding data structures helps parse API responses

## 9.2 Conditions and Loops

### Conditions (if/else)

```javascript
// JavaScript
if (age >= 18) {
  console.log("Adult");
} else if (age >= 13) {
  console.log("Teenager");
} else {
  console.log("Child");
}
```

```java
// Java
if (age >= 18) {
    System.out.println("Adult");
} else if (age >= 13) {
    System.out.println("Teenager");
} else {
    System.out.println("Child");
}
```

### Loops

```javascript
// JavaScript - for loop
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// JavaScript - while loop
let count = 0;
while (count < 5) {
  console.log(count);
  count++;
}

// JavaScript - for...of (arrays)
const fruits = ["apple", "banana", "orange"];
for (const fruit of fruits) {
  console.log(fruit);
}
```

```java
// Java - for loop
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}

// Java - while loop
int count = 0;
while (count < 5) {
    System.out.println(count);
    count++;
}

// Java - for-each (arrays)
String[] fruits = {"apple", "banana", "orange"};
for (String fruit : fruits) {
    System.out.println(fruit);
}
```

### Why testers need this

- Loops for iterating through test data
- Conditions for handling different test scenarios
- Understanding control flow helps read and debug code

## 9.3 Functions

### What is a function?

A reusable block of code that performs a specific task.

```javascript
// JavaScript
function add(a, b) {
  return a + b;
}

// Arrow function
const multiply = (a, b) => a * b;

// Using functions
console.log(add(5, 3));      // 8
console.log(multiply(4, 2)); // 8
```

```java
// Java
public int add(int a, int b) {
    return a + b;
}

// Using functions
int result = add(5, 3); // 8
```

### Why testers need this

- Reusable test utilities (login function, assertion helpers)
- Modular test scripts
- Understanding how code is organized

## 9.4 Arrays and Objects

### Arrays

```javascript
// JavaScript
const scores = [95, 87, 92, 78];
scores[0] = 100;
scores.push(85); // Add to end
scores.pop();    // Remove from end
scores.length;   // 4
scores.map(score => score * 2); // [190, 174, 184, 156]
```

```java
// Java
int[] scores = {95, 87, 92, 78};
scores[0] = 100;
// Arrays are fixed size in Java
```

### Objects

```javascript
// JavaScript
const user = {
  name: "John",
  age: 30,
  email: "john@example.com",
  isActive: true
};

user.name = "Jane";
user.phone = "123-456-7890"; // Add property
console.log(user.name);      // "Jane"
```

```java
// Java
class User {
    String name;
    int age;
    String email;
    boolean isActive;
}

User user = new User();
user.name = "John";
user.age = 30;
```

### Why testers need this

- Parsing JSON API responses
- Working with test data structures
- Understanding data models

## 9.5 Classes and Objects (OOP)

### Object-Oriented Programming Concepts

**OOP** is a programming paradigm based on objects that contain data and behavior.

### Key Concepts

#### Encapsulation

Bundling data and methods that operate on that data, restricting direct access.

```javascript
// JavaScript
class BankAccount {
  #balance = 0; // Private field

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount();
account.deposit(100);
console.log(account.getBalance()); // 100
// account.#balance // Error: private
```

```java
// Java
public class BankAccount {
    private double balance = 0;

    public void deposit(double amount) {
        if (amount > 0) {
            this.balance += amount;
        }
    }

    public double getBalance() {
        return this.balance;
    }
}
```

#### Inheritance

Creating new classes from existing classes.

```javascript
// JavaScript
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  speak() {
    console.log(`${this.name} barks`);
  }
}

const dog = new Dog("Rex");
dog.speak(); // "Rex barks"
```

```java
// Java
public class Animal {
    String name;

    public Animal(String name) {
        this.name = name;
    }

    public void speak() {
        System.out.println(name + " makes a sound");
    }
}

public class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }

    @Override
    public void speak() {
        System.out.println(name + " barks");
    }
}
```

#### Polymorphism

Same interface, different implementations.

```javascript
// JavaScript
class Shape {
  area() {
    throw new Error("Must implement area()");
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius * this.radius;
  }
}

class Square extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }

  area() {
    return this.side * this.side;
  }
}

const shapes = [new Circle(5), new Square(4)];
shapes.forEach(shape => console.log(shape.area()));
```

#### Abstraction

Hiding complex implementation details, exposing only necessary features.

```javascript
// JavaScript - Abstraction via interface-like pattern
class Database {
  constructor() {
    this.connection = this._connect();
  }

  _connect() {
    // Complex connection logic hidden
    return "connected";
  }

  query(sql) {
    // Complex query execution hidden
    return `Result for: ${sql}`;
  }
}

const db = new Database();
db.query("SELECT * FROM users"); // User doesn't see _connect()
```

### Why testers need OOP

- Understanding Page Object Model (classes for pages)
- Writing test utilities and helpers
- Understanding framework architecture
- Debugging test failures

## 9.6 Exception Handling

### What are exceptions?

Errors that occur during program execution that disrupt normal flow.

### Handling Exceptions

```javascript
// JavaScript
try {
  const result = riskyOperation();
  console.log(result);
} catch (error) {
  console.log("Error occurred:", error.message);
} finally {
  console.log("This always runs");
}
```

```java
// Java
try {
    int result = riskyOperation();
    System.out.println(result);
} catch (Exception e) {
    System.out.println("Error occurred: " + e.getMessage());
} finally {
    System.out.println("This always runs");
}
```

### Why testers need this

- Understanding error handling in application code
- Debugging test failures
- Writing robust test scripts

## 9.7 Async Programming

### What is async?

Asynchronous operations that don't block execution — important for API calls, file operations, and modern web apps.

### JavaScript Async/Await

```javascript
// JavaScript
async function fetchUserData() {
  try {
    const response = await fetch('https://api.example.com/user');
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log('Error:', error);
  }
}

// Using async function
fetchUserData().then(data => {
  console.log('User:', data.name);
});
```

```java
// Java - CompletableFuture
CompletableFuture<User> future = CompletableFuture.supplyAsync(() -> {
    return fetchUserData();
});

future.thenAccept(user -> {
    System.out.println("User: " + user.getName());
});
```

### Why testers need this

- Testing async API calls
- Understanding timing issues in tests
- Writing async test scripts
- Debugging race conditions

## 9.8 JSON

### What is JSON?

**JSON (JavaScript Object Notation)** is a lightweight data interchange format. It's the standard format for API requests and responses.

### JSON Structure

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "isActive": true,
  "addresses": [
    {
      "type": "home",
      "street": "123 Main St",
      "city": "New York"
    },
    {
      "type": "work",
      "street": "456 Office Blvd",
      "city": "New York"
    }
  ],
  "preferences": {
    "theme": "dark",
    "notifications": true
  }
}
```

### Working with JSON

```javascript
// JavaScript - Parse JSON
const jsonString = '{"name": "John", "age": 30}';
const user = JSON.parse(jsonString);
console.log(user.name); // "John"

// JavaScript - Create JSON
const userObj = { name: "Jane", age: 25 };
const jsonString2 = JSON.stringify(userObj);
console.log(jsonString2); // '{"name":"Jane","age":25}'
```

```java
// Java - Using Jackson/Gson
String json = "{\"name\": \"John\", \"age\": 30}";
User user = objectMapper.readValue(json, User.class);
String jsonString = objectMapper.writeValueAsString(user);
```

### Why testers need this

- Parsing API responses
- Validating response structure
- Creating test data
- Debugging API issues

## 9.9 HTTP Requests

### What is HTTP?

**HTTP (HyperText Transfer Protocol)** is the protocol for communication between web clients and servers. APIs use HTTP.

### HTTP Methods

| Method | Purpose | Example |
|---|---|---|
| **GET** | Retrieve data | `GET /users/123` |
| **POST** | Create data | `POST /users` |
| **PUT** | Update data (full) | `PUT /users/123` |
| **PATCH** | Update data (partial) | `PATCH /users/123` |
| **DELETE** | Delete data | `DELETE /users/123` |

### HTTP Status Codes

| Code | Meaning | Example |
|---|---|---|
| **200** | OK | Successful GET |
| **201** | Created | Successful POST |
| **204** | No Content | Successful DELETE |
| **400** | Bad Request | Invalid input |
| **401** | Unauthorized | Missing/invalid auth |
| **403** | Forbidden | No permission |
| **404** | Not Found | Resource doesn't exist |
| **500** | Internal Server Error | Server error |

### HTTP Request Example

```javascript
// JavaScript - Fetch API
const response = await fetch('https://api.example.com/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer token123'
  },
  body: JSON.stringify({
    name: 'John',
    email: 'john@example.com'
  })
});

const data = await response.json();
console.log(data);
```

```java
// Java - RestTemplate/HttpClient
HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://api.example.com/users"))
    .header("Content-Type", "application/json")
    .header("Authorization", "Bearer token123")
    .POST(HttpRequest.BodyPublishers.ofString(
        "{\"name\":\"John\",\"email\":\"john@example.com\"}"))
    .build();

HttpResponse<String> response = client.send(request, 
    HttpResponse.BodyHandlers.ofString());
```

### Why testers need this

- API testing
- Understanding how frontend communicates with backend
- Debugging API issues
- Writing API test scripts

## 9.10 DOM Basics

### What is DOM?

**DOM (Document Object Model)** is the tree-like representation of an HTML document. It allows JavaScript to access and manipulate page elements.

### DOM Structure

```html
<!DOCTYPE html>
<html>
<head>
  <title>Login Page</title>
</head>
<body>
  <div id="container">
    <form id="loginForm">
      <input type="email" id="email" name="email">
      <input type="password" id="password" name="password">
      <button type="submit" id="loginBtn">Login</button>
    </form>
  </div>
</body>
</html>
```

**DOM Tree:**
```
html
├── head
│   └── title
└── body
    └── div#container
        └── form#loginForm
            ├── input#email
            ├── input#password
            └── button#loginBtn
```

### DOM Manipulation

```javascript
// JavaScript - Access elements
document.getElementById('email');
document.querySelector('#email');
document.querySelector('input[type="email"]');
document.querySelectorAll('.form-input');

// JavaScript - Modify elements
const emailInput = document.getElementById('email');
emailInput.value = 'test@example.com';
emailInput.setAttribute('placeholder', 'Enter email');
emailInput.classList.add('error');

// JavaScript - Event listeners
document.getElementById('loginBtn').addEventListener('click', function() {
  console.log('Login clicked');
});
```

### Why testers need this

- Understanding how Selenium/Playwright locate elements
- Debugging UI issues
- Understanding page structure
- Writing custom JavaScript for testing

## 9.11 Database Queries

### Basic SQL

```sql
-- SELECT: Retrieve data
SELECT * FROM users WHERE email = 'test@example.com';
SELECT name, age FROM users WHERE age > 18 ORDER BY name;

-- INSERT: Add data
INSERT INTO users (name, email, age) VALUES ('John', 'john@example.com', 30);

-- UPDATE: Modify data
UPDATE users SET age = 31 WHERE email = 'john@example.com';

-- DELETE: Remove data
DELETE FROM users WHERE id = 123;

-- JOIN: Combine tables
SELECT u.name, o.order_id, o.total
FROM users u
JOIN orders o ON u.id = o.user_id;

-- Aggregation
SELECT COUNT(*) FROM users;
SELECT AVG(age) FROM users;
SELECT status, COUNT(*) FROM orders GROUP BY status;
```

### Why testers need this

- Verifying data in database
- Test data setup and cleanup
- Debugging data-related issues
- Understanding data relationships

## 9.12 Git and GitHub Basics

### What is Git?

**Git** is a version control system that tracks changes to code over time.

### Basic Commands

```bash
# Initialize repository
git init

# Clone repository
git clone https://github.com/user/repo.git

# Check status
git status

# Add files
git add file.js
git add .

# Commit changes
git commit -m "Add login test"

# Push to remote
git push origin main

# Pull from remote
git pull origin main

# Create branch
git checkout -b feature/login-test

# Merge branch
git checkout main
git merge feature/login-test

# View history
git log --oneline
```

### Why testers need this

- Version control test scripts
- Collaborate with team
- Track changes to test cases
- Contribute to test frameworks

## 9.13 Module 9 — Exercises

1. Write a JavaScript function that validates email format.
2. Create a JSON object representing a user profile and parse it.
3. Write a SQL query to find all users who registered in the last 30 days.
4. Explain how you'd use Git to track changes to test scripts.
5. Write a simple async function that fetches data from an API.

---
# MODULE 10: TESTING TOOLS — IN-DEPTH GUIDE

This module covers the major testing tools used in industry. For each: purpose, how it works, key features, limitations, and practical workflow.

## PART A: TEST MANAGEMENT & API TESTING

### 10.1.1 Jira

**What:** Issue tracking and project management tool. The industry standard for bug tracking and agile project management.

**Why testers use it:** Log bugs, track test cases (with plugins), manage sprints, create reports.

**Key features:**
- Issue types: Bug, Story, Task, Epic
- Custom fields (severity, priority, environment, test case ID)
- Workflow customization (New → Open → In Progress → Fixed → Verified → Closed)
- Integrations: Confluence, Bitbucket, Slack, test management plugins
- Agile boards (Scrum/Kanban)
- Dashboards and reports

**How a bug flows in Jira:**
1. Tester creates bug → status: "Open"
2. Developer picks up → status: "In Progress"
3. Developer fixes → status: "Fixed"
4. Tester retests → status: "Verified" or "Reopened"
5. QA Lead closes → status: "Closed"

**Limitations:** Not a dedicated test management tool — needs plugins (Zephyr, Xray) for test case management.

**Practical workflow:**
- Create bug with all required fields
- Link to story/requirement
- Assign to developer
- Track through workflow
- Generate burndown/velocity reports

---

### 10.1.2 TestRail

**What:** Dedicated test management tool for organizing, managing, and tracking test cases and test runs.

**Why testers use it:** Purpose-built for test management — better than Jira for complex test case hierarchies.

**Key features:**
- Test case management (hierarchical suites)
- Test runs (execute suites, track results)
- Defect integration (Jira, Bugzilla)
- Requirements traceability
- Custom fields and workflows
- Reporting and metrics
- API for automation integration

**How it works:**
1. Create test case suites (by module/feature)
2. Add test cases to suites
3. Create test run (select cases + assignee + date)
4. Execute tests, mark pass/fail
5. Link defects to failed cases
6. Generate reports

**Limitations:** Expensive, separate from issue tracking (needs Jira integration), learning curve.

**When to choose TestRail vs Jira+Zephyr:**
- TestRail: Large test case libraries, complex hierarchies, dedicated QA teams
- Jira+Zephyr: Smaller teams, tight Jira integration, agile workflows

---

### 10.1.3 Zephyr (Jira Plugin)

**What:** Test management plugin for Jira — brings test case management into Jira.

**Key features:**
- Test case creation and management within Jira
- Test cycles (test runs)
- Defect linking
- Traceability (requirements → test cases → defects)
- Dashboards and reports
- Integration with automation tools

**How it works:**
1. Install Zephyr plugin in Jira
2. Create test cases as Jira issues (type: "Test")
3. Add to test cycles
4. Execute and mark results
5. Link defects
6. View reports in Jira dashboards

**Advantages:** Seamless Jira integration, familiar interface, no separate tool.

**Limitations:** Requires Jira, can be slow with large test case libraries, less feature-rich than dedicated tools.

---

### 10.1.4 Azure Test Plans

**What:** Microsoft's test management solution integrated with Azure DevOps.

**Key features:**
- Test case management
- Test plans and test suites
- Exploratory testing tools
- Requirements traceability
- Integration with Azure Pipelines (CI/CD)
- Code coverage integration
- Manual and automated test execution

**How it works:**
1. Create test plan in Azure DevOps
2. Add test cases to suites
3. Execute manually or via automated pipeline
4. Track results and defects
5. View traceability and coverage reports

**When to choose:** Teams already using Azure DevOps, Microsoft ecosystem, .NET projects.

**Limitations:** Tied to Azure ecosystem, less flexible than dedicated tools, expensive for large teams.

---

## PART B: API TESTING TOOLS

### 10.2.1 Postman

**What:** API development and testing platform. The most popular tool for API testing.

**Why testers use it:** Easy to use, powerful features, great for manual and automated API testing.

**Key features:**
- Send HTTP requests (GET, POST, PUT, DELETE, etc.)
- Collections (organize related requests)
- Environments (variables for different environments)
- Pre-request scripts and tests (JavaScript)
- Collection runner (run multiple requests)
- Newman (command-line runner for CI/CD)
- Mock servers
- Monitoring

**How it works:**
1. Create collection for API
2. Add requests with method, URL, headers, body
3. Set environment variables (base URL, auth token)
4. Write tests in JavaScript (pm.test)
5. Run collection or use Newman in CI/CD

**Example — Postman Test Script:**
```javascript
// Test: POST /api/users returns 201
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("Response has user id", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.id).to.exist;
});

pm.test("Response time is under 2s", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});
```

**Automation with Newman:**
```bash
# Run collection in CI/CD
newman run collection.json \
  --environment staging.json \
  --reporters cli,junit \
  --reporter-junit-export results.xml
```

**Limitations:** GUI-based (not ideal for complex automation), licensing for team features, can be slow for large collections.

---

### 10.2.2 Swagger / OpenAPI

**What:** API documentation and design tool. OpenAPI is the specification; Swagger is the toolset.

**Why testers use it:** Understand API contract, generate test cases, validate responses.

**Key features:**
- API documentation (interactive)
- Request/response schemas
- Authentication details
- Example requests/responses
- Code generation
- Validation

**How testers use it:**
1. Read API documentation to understand endpoints
2. Identify required parameters, headers, body
3. Understand response structure
4. Create test cases based on documented behavior
5. Validate responses against schema

**Example — OpenAPI Spec:**
```yaml
paths:
  /users:
    post:
      summary: Create a new user
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                name:
                  type: string
                email:
                  type: string
                  format: email
      responses:
        '201':
          description: User created
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: integer
                  name:
                    type: string
                  email:
                    type: string
```

**Tools:** Swagger UI, Swagger Editor, Postman (imports OpenAPI), openapi-generator.

**Limitations:** Documentation may be outdated, doesn't replace actual testing.

---

### 10.2.3 Insomnia

**What:** Open-source API client (alternative to Postman).

**Key features:**
- Send HTTP requests
- Collections and environments
- GraphQL support
- Git sync
- Plugins
- Open-source (free)

**When to choose Insomnia vs Postman:**
- Insomnia: Open-source preference, Git integration, privacy concerns
- Postman: Larger community, more features, better team collaboration

---

## PART C: FRONTEND AUTOMATION TOOLS

### 10.3.1 Selenium

**What:** The most widely used web automation framework. Supports multiple browsers and languages.

**Why testers use it:** Industry standard, huge community, extensive documentation, supports all major browsers.

**Key features:**
- WebDriver protocol (controls browsers)
- Multiple browser support (Chrome, Firefox, Safari, Edge)
- Multiple language bindings (Java, Python, C#, JavaScript, Ruby)
- Selenium Grid (parallel execution)
- WebDriverWait (explicit waits)
- Actions class (complex interactions)
- Takes screenshots

**How it works:**
1. Create WebDriver instance (browser)
2. Navigate to URL
3. Locate elements (by ID, name, CSS, XPath)
4. Perform actions (click, type, select)
5. Verify results
6. Close browser

**Example — Selenium (Java):**
```java
WebDriver driver = new ChromeDriver();
driver.get("https://app.example.com/login");

driver.findElement(By.id("email")).sendKeys("test@example.com");
driver.findElement(By.id("password")).sendKeys("Test@123");
driver.findElement(By.id("loginBtn")).click();

// Wait and verify
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
wait.until(ExpectedConditions.urlContains("/dashboard"));

Assert.assertTrue(driver.getCurrentUrl().contains("/dashboard"));
driver.quit();
```

**Selenium Grid:**
```bash
# Start hub
java -jar selenium-server.jar hub --port 4444

# Start nodes (browsers)
java -jar selenium-server.jar node --hub http://localhost:4444
```

**Limitations:**
- Steeper learning curve
- Requires manual wait management (flaky tests)
- No built-in reporting
- No auto-waiting (unlike Playwright/Cypress)
- Can be slow for complex interactions

**When to choose Selenium:**
- Legacy projects
- Need multi-browser support
- Team has Java/Python skills
- Large existing test suite

---

### 10.3.2 Playwright

**What:** Modern end-to-end testing framework by Microsoft. Faster, more reliable than Selenium.

**Why testers use it:** Auto-waiting, cross-browser, parallel execution, excellent debugging, modern API.

**Key features:**
- Auto-waiting (no manual waits needed)
- Cross-browser (Chromium, Firefox, WebKit)
- Parallel execution built-in
- Trace viewer (debugging)
- Code generation
- Multiple languages (JavaScript, Python, Java, C#)
- Network interception
- Mobile emulation

**How it works:**
1. Install Playwright
2. Write test using Playwright API
3. Run tests (parallel by default)
4. View reports and traces

**Example — Playwright (JavaScript):**
```javascript
import { test, expect } from '@playwright/test';

test('user can login', async ({ page }) => {
  await page.goto('https://app.example.com/login');
  
  // Auto-waits for elements
  await page.fill('#email', 'test@example.com');
  await page.fill('#password', 'Test@123');
  await page.click('#loginBtn');
  
  // Auto-waits for navigation
  await page.waitForURL('**/dashboard');
  
  await expect(page.locator('h1')).toContainText('Dashboard');
});
```

**Parallel execution config:**
```javascript
// playwright.config.js
export default {
  workers: 4,
  fullyParallel: true,
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } }
  ]
};
```

**Advantages over Selenium:**
- Auto-waiting (fewer flaky tests)
- Faster execution
- Better debugging (trace viewer)
- Simpler API
- Built-in parallel execution
- Better documentation

**Limitations:**
- Newer (smaller community than Selenium)
- Requires Node.js or language runtime
- Not ideal for legacy IE testing

**When to choose Playwright:**
- New projects
- Need reliable, fast tests
- Team comfortable with JavaScript/Python
- Modern web applications

---

### 10.3.3 Cypress

**What:** JavaScript-based end-to-end testing framework. Runs in the browser.

**Why testers use it:** Developer-friendly, real-time debugging, excellent documentation, fast for small test suites.

**Key features:**
- Runs in browser (same environment as app)
- Real-time debugging (time travel)
- Automatic waiting and retrying
- Built-in screenshots and videos
- Excellent documentation
- Component testing
- Parallel execution (across browsers)

**How it works:**
1. Install Cypress
2. Write tests in JavaScript
3. Run with `cypress open` (interactive) or `cypress run` (headless)
4. Debug with time travel

**Example — Cypress:**
```javascript
// cypress/e2e/login.cy.js
describe('Login', () => {
  it('user can login with valid credentials', () => {
    cy.visit('https://app.example.com/login');
    
    cy.get('#email').type('test@example.com');
    cy.get('#password').type('Test@123');
    cy.get('#loginBtn').click();
    
    cy.url().should('include', '/dashboard');
    cy.get('h1').should('contain', 'Dashboard');
  });
});
```

**Advantages:**
- Excellent developer experience
- Real-time debugging
- Fast for small suites
- Great documentation
- Component testing

**Limitations:**
- Single browser tab at a time (no multi-tab testing)
- Limited cross-domain testing
- Requires Node.js
- Not ideal for large test suites (scalability)
- Cannot test multiple browser tabs/windows simultaneously

**When to choose Cypress:**
- Frontend-heavy applications
- Developer-centric testing
- Small to medium test suites
- Need excellent debugging

**Playwright vs Cypress:**

| Aspect | Playwright | Cypress |
|---|---|---|
| Browser tabs | Multiple | Single |
| Parallel execution | Built-in | Across browsers |
| Debugging | Trace viewer | Time travel |
| Learning curve | Moderate | Low |
| Cross-domain | Supported | Limited |
| Best for | Large suites, E2E | Small suites, component |

---

## PART D: UNIT/BACKEND TESTING TOOLS

### 10.4.1 Jest

**What:** JavaScript testing framework by Meta. The most popular for React/Node.js projects.

**Key features:**
- Test runner and assertion library
- Mocking capabilities
- Snapshot testing
- Code coverage
- Watch mode
- Async testing

**Example:**
```javascript
// utils.test.js
const { calculateDiscount } = require('./utils');

describe('calculateDiscount', () => {
  test('applies 10% discount', () => {
    expect(calculateDiscount(100, 10)).toBe(90);
  });

  test('handles zero price', () => {
    expect(calculateDiscount(0, 10)).toBe(0);
  });

  test('throws on negative discount', () => {
    expect(() => calculateDiscount(100, -10)).toThrow();
  });
});
```

---

### 10.4.2 Vitest

**What:** Next-generation testing framework for Vite projects. Faster than Jest.

**Key features:**
- Vite-native (fast)
- Jest-compatible API
- Built-in TypeScript support
- Watch mode
- Coverage
- Parallel execution

**When to choose Vitest vs Jest:**
- Vitest: Vite projects, need speed, TypeScript
- Jest: Legacy projects, larger ecosystem

---

### 10.4.3 Mocha + Chai

**What:** Flexible testing framework (Mocha) with assertion library (Chai). Common in Node.js.

**Example:**
```javascript
// Mocha + Chai
const { expect } = require('chai');
const { calculateDiscount } = require('./utils');

describe('calculateDiscount', function() {
  it('should apply 10% discount', function() {
    expect(calculateDiscount(100, 10)).to.equal(90);
  });

  it('should handle zero price', function() {
    expect(calculateDiscount(0, 10)).to.equal(0);
  });
});
```

**When to choose Mocha+Chai vs Jest:**
- Mocha+Chai: Flexibility, custom reporters, older projects
- Jest: All-in-one, faster setup, larger ecosystem

---

### 10.4.4 Supertest

**What:** HTTP assertion library for testing Node.js APIs.

**Example:**
```javascript
const request = require('supertest');
const app = require('./app');

describe('GET /api/users', () => {
  it('should return all users', async () => {
    const response = await request(app)
      .get('/api/users')
      .expect(200);

    expect(response.body).to.be.an('array');
    expect(response.body.length).to.be.greaterThan(0);
  });

  it('should return 401 without auth', async () => {
    await request(app)
      .get('/api/users')
      .expect(401);
  });
});
```

---

### 10.4.5 JUnit (Java)

**What:** Standard unit testing framework for Java.

**Example:**
```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class CalculatorTest {
    @Test
    public void testAdd() {
        Calculator calc = new Calculator();
        assertEquals(5, calc.add(2, 3));
    }

    @Test
    public void testDivideByZero() {
        Calculator calc = new Calculator();
        assertThrows(ArithmeticException.class, () -> {
            calc.divide(10, 0);
        });
    }
}
```

---

### 10.4.6 PyTest (Python)

**What:** Python testing framework. Simple, powerful, widely used.

**Example:**
```python
# test_calculator.py
import pytest
from calculator import Calculator

def test_add():
    calc = Calculator()
    assert calc.add(2, 3) == 5

def test_divide_by_zero():
    calc = Calculator()
    with pytest.raises(ZeroDivisionError):
        calc.divide(10, 0)

@pytest.mark.parametrize("a,b,expected", [
    (2, 3, 5),
    (0, 0, 0),
    (-1, 1, 0)
])
def test_add_multiple(a, b, expected):
    calc = Calculator()
    assert calc.add(a, b) == expected
```

---

## PART E: PERFORMANCE TESTING TOOLS

### 10.5.1 JMeter

**What:** Open-source load testing tool by Apache. The industry standard for performance testing.

**Why testers use it:** Free, powerful, supports multiple protocols (HTTP, JDBC, FTP, etc.), extensive documentation.

**Key features:**
- Thread groups (virtual users)
- Samplers (requests)
- Assertions (validation)
- Timers (think time)
- Listeners (results, graphs)
- Controllers (logic)
- Plugins
- Distributed testing

**How it works:**
1. Create Test Plan
2. Add Thread Group (users, ramp-up, duration)
3. Add HTTP Request Sampler (URL, method, parameters)
4. Add assertions (status code, response time)
5. Add listeners (results, graphs)
6. Run test
7. Analyze results

**Example — JMeter Test Plan:**
```
Test Plan
└── Thread Group (100 users, 10s ramp-up, 60s duration)
    └── HTTP Request
        ├── Server: api.example.com
        ├── Method: GET
        ├── Path: /api/users
        └── Assertions
            ├── Response Code: 200
            └── Response Time: < 2000ms
    └── View Results Tree
    └── Summary Report
    └── Graph Results
```

**Key metrics:**
- Response time (avg, min, max, 90th percentile)
- Throughput (requests/second)
- Error rate
- Concurrent users

**Limitations:**
- GUI-heavy (can be cumbersome)
- Resource-intensive for large tests
- Requires Java
- Steeper learning curve for complex scenarios

---

### 10.5.2 k6

**What:** Modern load testing tool by Grafana. Script-based, developer-friendly.

**Why testers use it:** JavaScript-based, easy to learn, great for developers, cloud-friendly.

**Key features:**
- JavaScript/TypeScript test scripts
- Built-in metrics
- Thresholds (pass/fail criteria)
- Distributed execution
- Cloud integration (Grafana Cloud)
- Real-time metrics
- CLI-based (CI/CD friendly)

**Example — k6 Script:**
```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 100 },  // Ramp up to 100 users
    { duration: '1m', target: 100 },   // Stay at 100 users
    { duration: '30s', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], // 95% of requests < 2s
    http_req_failed: ['rate<0.01'],    // Error rate < 1%
  },
};

export default function () {
  const response = http.get('https://api.example.com/users');
  
  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 2s': (r) => r.timings.duration < 2000,
  });
  
  sleep(1);
}
```

**Run:**
```bash
k6 run script.js
```

**Advantages over JMeter:**
- Code-based (version control friendly)
- Easier to learn for developers
- Better for CI/CD integration
- More modern metrics

**Limitations:**
- Smaller community than JMeter
- Less GUI support
- Fewer protocol options (HTTP-focused)

---

## PART F: SECURITY TESTING TOOLS

### 10.6.1 OWASP ZAP (Zed Attack Proxy)

**What:** Open-source web application security scanner by OWASP.

**Why testers use it:** Free, powerful, industry standard for automated security testing.

**Key features:**
- Automated scanning (spider, active scan)
- Manual testing tools (proxy, fuzzer)
- OWASP Top 10 checks
- API scanning
- Authentication support
- Reporting

**How it works:**
1. Configure ZAP as proxy
2. Browse application through ZAP (spider)
3. Run active scan
4. Review alerts
5. Generate report

**Example — ZAP Scan:**
```
1. Start ZAP
2. Set browser proxy to localhost:8080
3. Browse application (ZAP records traffic)
4. Spider the application (discover all URLs)
5. Run active scan (test for vulnerabilities)
6. Review alerts (SQL injection, XSS, etc.)
7. Generate HTML report
```

**What it detects:**
- SQL Injection
- Cross-Site Scripting (XSS)
- Cross-Site Request Forgery (CSRF)
- Security misconfigurations
- Sensitive data exposure
- Broken authentication

**Limitations:**
- False positives
- Requires manual verification
- Not a replacement for penetration testing
- Can be resource-intensive

---

### 10.6.2 Burp Suite

**What:** Web application security testing platform. Industry standard for penetration testing.

**Key features:**
- Intercepting proxy
- Spider and scanner
- Intruder (brute force, fuzzing)
- Repeater (manual request manipulation)
- Sequencer (session token analysis)
- Collaborator (out-of-band testing)
- Extensibility (BApps)

**How it works:**
1. Configure browser proxy to Burp
2. Browse application (traffic intercepted)
3. Use Repeater to modify requests manually
4. Use Intruder for automated attacks
5. Use Scanner for automated vulnerability detection
6. Review issues and generate report

**Burp Suite Editions:**
- **Community:** Free, basic features
- **Professional:** ~$449/year, full features
- **Enterprise:** Custom pricing, team features

**When to choose Burp vs ZAP:**
- Burp: Professional penetration testing, advanced features
- ZAP: Automated scanning, CI/CD integration, free

---

## PART G: CODE QUALITY TOOLS

### 10.7.1 SonarQube

**What:** Code quality and security analysis platform. Continuous inspection.

**Why testers use it:** Identify code smells, bugs, vulnerabilities, security hotspots.

**Key features:**
- Static code analysis
- Bug detection
- Code smell detection
- Security vulnerability detection
- Code coverage integration
- Quality gates (pass/fail criteria)
- Dashboards and reports
- CI/CD integration

**How it works:**
1. Install SonarQube server
2. Configure scanner in build pipeline
3. Run analysis on code
4. View issues in SonarQube dashboard
5. Fix issues and re-analyze
6. Quality gate determines pass/fail

**Metrics:**
- Bugs
- Vulnerabilities
- Code smells
- Coverage
- Duplications
- Security hotspots

**Example — Quality Gate:**
```
Quality Gate Conditions:
- Coverage on New Code ≥ 80%
- Duplicated Lines ≤ 3%
- Bugs = 0
- Vulnerabilities = 0
- Code Smells ≤ 5
```

**Limitations:**
- Requires setup and maintenance
- Can produce false positives
- Not a replacement for testing
- Expensive for large projects

---

### 10.7.2 ESLint

**What:** JavaScript/TypeScript linter. Identifies code quality issues.

**Key features:**
- Code style enforcement
- Bug detection
- Best practice enforcement
- Custom rules
- Auto-fix
- IDE integration

**Example — ESLint Config:**
```javascript
// .eslintrc.js
module.exports = {
  extends: ['eslint:recommended', 'prettier'],
  rules: {
    'no-unused-vars': 'error',
    'no-console': 'warn',
    'eqeqeq': 'error',
    'prefer-const': 'error'
  }
};
```

**Run:**
```bash
eslint . --fix
```

---

## PART H: CI/CD TOOLS

### 10.8.1 GitHub Actions

**What:** CI/CD platform built into GitHub. Automates workflows on Git events.

**Why testers use it:** Run tests automatically on every push/PR, integrate with test tools.

**Key features:**
- YAML-based workflow definitions
- Event triggers (push, PR, schedule)
- Matrix builds (multiple OS/browsers)
- Secrets management
- Artifact storage
- Marketplace (actions)

**Example — Test Workflow:**
```yaml
# .github/workflows/test.yml
name: Tests

on:
  push:
    branches: [main]
  pull_request:

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test

  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npx playwright install --with-deps
      - run: npx playwright test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

---

### 10.8.2 Jenkins

**What:** Open-source automation server. Industry standard for CI/CD (especially on-premise).

**Why testers use it:** Flexible, plugin ecosystem, self-hosted, supports any tool.

**Key features:**
- Pipeline as Code (Jenkinsfile)
- Plugin ecosystem (1000+ plugins)
- Distributed builds (agents)
- Integration with everything
- Self-hosted (data control)
- Scheduled builds

**Example — Jenkinsfile:**
```groovy
pipeline {
    agent any
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Install') {
            steps {
                sh 'npm install'
            }
        }
        
        stage('Unit Tests') {
            steps {
                sh 'npm test'
            }
        }
        
        stage('E2E Tests') {
            steps {
                sh 'npx playwright install --with-deps'
                sh 'npx playwright test'
            }
        }
        
        stage('Report') {
            steps {
                publishHTML([
                    reportDir: 'playwright-report',
                    reportFiles: 'index.html',
                    reportName: 'Playwright Report'
                ])
            }
        }
    }
    
    post {
        always {
            junit 'results.xml'
        }
    }
}
```

---

## PART I: TOOL SELECTION GUIDE

### How to choose tools

| Criteria | Questions to Ask |
|---|---|
| **Project type** | Web? Mobile? API? Desktop? |
| **Team skills** | What languages does team know? |
| **Budget** | Open-source or commercial? |
| **Scale** | How many tests? How often? |
| **Integration** | What tools already in use? |
| **Maintenance** | Who maintains the tests? |
| **Timeline** | How quickly needed? |

### Recommended Tool Stacks

**Startup/Small Team:**
- Test management: Jira + Zephyr (free tier)
- API testing: Postman + Newman
- UI automation: Playwright
- Unit testing: Jest/Vitest
- Performance: k6
- Security: OWASP ZAP
- CI/CD: GitHub Actions

**Enterprise/Large Team:**
- Test management: TestRail or Azure Test Plans
- API testing: Postman Enterprise or RestAssured
- UI automation: Selenium Grid or Playwright
- Unit testing: JUnit + JaCoCo or Jest + Istanbul
- Performance: JMeter or LoadRunner
- Security: Burp Suite Enterprise
- CI/CD: Jenkins or GitLab CI

**Microsoft/.NET Shop:**
- Test management: Azure Test Plans
- Unit testing: NUnit/xUnit
- API testing: Postman or RestAssured
- UI automation: Selenium or Playwright
- CI/CD: Azure Pipelines

---
# MODULE 11: API TESTING — ADVANCED

## 11.1 What is an API?

**API (Application Programming Interface)** is a set of rules that allows different software applications to communicate with each other. It's like a waiter in a restaurant — you (client) tell the waiter what you want, the waiter (API) brings it from the kitchen (server).

### Types of APIs

| Type | Description | Example |
|---|---|---|
| **REST** | Representational State Transfer — uses HTTP methods, stateless | Most modern web APIs |
| **SOAP** | Simple Object Access Protocol — XML-based, strict | Legacy enterprise systems |
| **GraphQL** | Query language — client specifies exact data needed | Modern flexible APIs |
| **gRPC** | Google's RPC framework — high performance | Microservices |
| **WebSocket** | Real-time bidirectional communication | Chat, live updates |

### Why API Testing Matters

- APIs are the backbone of modern applications
- UI testing doesn't cover all API scenarios
- API bugs affect all clients (web, mobile, third-party)
- APIs can be tested faster and more thoroughly than UI
- API testing is highly automatable

## 11.2 HTTP Methods

| Method | Purpose | Idempotent | Safe | Example |
|---|---|---|---|---|
| **GET** | Retrieve resource | Yes | Yes | `GET /users/123` |
| **POST** | Create resource | No | No | `POST /users` |
| **PUT** | Replace resource (full) | Yes | No | `PUT /users/123` |
| **PATCH** | Update resource (partial) | No | No | `PATCH /users/123` |
| **DELETE** | Delete resource | Yes | No | `DELETE /users/123` |
| **HEAD** | Get headers only | Yes | Yes | `HEAD /users/123` |
| **OPTIONS** | Get supported methods | Yes | Yes | `OPTIONS /users/123` |

### Key Concepts

- **Idempotent:** Multiple identical requests have same effect as one (GET, PUT, DELETE are idempotent; POST, PATCH are not)
- **Safe:** Doesn't modify resources (GET, HEAD, OPTIONS are safe)

## 11.3 HTTP Status Codes

### Success (2xx)

| Code | Meaning | When Used |
|---|---|---|
| **200** | OK | Successful GET, PUT, PATCH, DELETE |
| **201** | Created | Successful POST (resource created) |
| **202** | Accepted | Request accepted for processing (async) |
| **204** | No Content | Successful DELETE, no response body |

### Redirection (3xx)

| Code | Meaning | When Used |
|---|---|---|
| **301** | Moved Permanently | Resource moved to new URL |
| **302** | Found | Temporary redirect |
| **304** | Not Modified | Cached version is current |

### Client Error (4xx)

| Code | Meaning | When Used |
|---|---|---|
| **400** | Bad Request | Invalid input, malformed request |
| **401** | Unauthorized | Missing/invalid authentication |
| **403** | Forbidden | Authenticated but no permission |
| **404** | Not Found | Resource doesn't exist |
| **405** | Method Not Allowed | Wrong HTTP method |
| **409** | Conflict | Resource conflict (e.g., duplicate) |
| **422** | Unprocessable Entity | Valid JSON but semantic errors |
| **429** | Too Many Requests | Rate limit exceeded |

### Server Error (5xx)

| Code | Meaning | When Used |
|---|---|---|
| **500** | Internal Server Error | Unexpected server error |
| **502** | Bad Gateway | Invalid response from upstream |
| **503** | Service Unavailable | Server overloaded/maintenance |
| **504** | Gateway Timeout | Upstream timeout |

## 11.4 Request and Response

### HTTP Request Structure

```
POST /api/users HTTP/1.1
Host: api.example.com
Authorization: Bearer token123
Content-Type: application/json
Accept: application/json
Content-Length: 52

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

**Components:**
- **Method:** POST
- **URL/Path:** /api/users
- **Headers:** Metadata about request
- **Body:** Data being sent

### HTTP Response Structure

```
HTTP/1.1 201 Created
Content-Type: application/json
X-Request-Id: abc123
Cache-Control: no-cache

{
  "id": 123,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Components:**
- **Status Code:** 201
- **Headers:** Metadata about response
- **Body:** Data returned

## 11.5 Headers

### Common Request Headers

| Header | Purpose | Example |
|---|---|---|
| **Authorization** | Authentication | `Bearer token123` |
| **Content-Type** | Request body format | `application/json` |
| **Accept** | Desired response format | `application/json` |
| **User-Agent** | Client identification | `Mozilla/5.0...` |
| **Accept-Language** | Preferred language | `en-US` |

### Common Response Headers

| Header | Purpose | Example |
|---|---|---|
| **Content-Type** | Response body format | `application/json` |
| **Content-Length** | Response size | `512` |
| **Cache-Control** | Caching instructions | `no-cache` |
| **Set-Cookie** | Set cookies | `session=abc123` |
| **Location** | Redirect URL | `/users/123` |
| **X-Request-Id** | Request tracking | `abc123` |

## 11.6 Parameters

### Query Parameters

Appended to URL after `?`:

```
GET /api/users?page=2&limit=10&sort=name&order=asc
```

**Use cases:** Filtering, pagination, sorting, search.

### Path Parameters

Part of URL path:

```
GET /api/users/123
GET /api/users/123/orders/456
```

**Use cases:** Identifying specific resources.

### Request Body Parameters

In request body (POST, PUT, PATCH):

```json
{
  "name": "John",
  "email": "john@example.com"
}
```

## 11.7 Authentication and Authorization

### Authentication vs Authorization

- **Authentication:** Who are you? (Verifying identity)
- **Authorization:** What can you do? (Verifying permissions)

### Authentication Methods

| Method | Description | Example |
|---|---|---|
| **API Key** | Simple key in header/query | `X-API-Key: abc123` |
| **Basic Auth** | Username:password (Base64) | `Authorization: Basic dXNlcjpwYXNz` |
| **Bearer Token** | Token in header | `Authorization: Bearer token123` |
| **OAuth 2.0** | Delegated authorization | Access token + refresh token |
| **JWT** | JSON Web Token | `Authorization: Bearer eyJhbGci...` |
| **Session** | Cookie-based | `Cookie: session=abc123` |

### JWT (JSON Web Token)

**Structure:** `header.payload.signature`

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJVadQssw5c
```

**Parts:**
- **Header:** Algorithm and token type
- **Payload:** Claims (user ID, roles, expiry)
- **Signature:** Verification signature

**Testing JWT:**
- Valid token → 200
- Expired token → 401
- Invalid signature → 401
- Tampered payload → 401
- Missing token → 401

## 11.8 API Testing Types

### Positive Testing

Test with valid inputs, verify correct behavior.

```javascript
// Postman test
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has required fields", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('id');
    pm.expect(jsonData).to.have.property('name');
    pm.expect(jsonData).to.have.property('email');
});
```

### Negative Testing

Test with invalid inputs, verify error handling.

```javascript
// Test: Invalid email
pm.test("Status code is 400", function () {
    pm.response.to.have.status(400);
});

pm.test("Error message is present", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('error');
    pm.expect(jsonData.error).to.include('email');
});
```

### Boundary Testing

Test boundary values for parameters.

```javascript
// Test: Max length name (100 chars)
// Test: Min length name (1 char)
// Test: Empty name
// Test: Special characters in name
```

### Security Testing

Test for vulnerabilities.

```javascript
// Test: SQL injection in search parameter
// GET /api/users?search=' OR 1=1--

// Test: XSS in name field
// POST /api/users {"name": "<script>alert('xss')</script>"}

// Test: Unauthorized access
// GET /api/users without Authorization header → 401

// Test: Rate limiting
// Send 1000 requests rapidly → 429 after threshold
```

## 11.9 Schema Validation

### What is schema validation?

Verifying that API response matches expected structure (fields, types, formats).

### Using JSON Schema

```json
{
  "type": "object",
  "required": ["id", "name", "email"],
  "properties": {
    "id": { "type": "integer" },
    "name": { "type": "string" },
    "email": { "type": "string", "format": "email" },
    "age": { "type": "integer", "minimum": 0, "maximum": 150 }
  }
}
```

### Postman Schema Validation

```javascript
const schema = {
  "type": "object",
  "required": ["id", "name", "email"],
  "properties": {
    "id": { "type": "integer" },
    "name": { "type": "string" },
    "email": { "type": "string" }
  }
};

pm.test("Response matches schema", function () {
    const response = pm.response.json();
    // Use ajv library for validation
    const Ajv = require('ajv');
    const ajv = new Ajv();
    const validate = ajv.compile(schema);
    const valid = validate(response);
    pm.expect(valid).to.be.true;
});
```

## 11.10 API Chaining

### What is it?

Using response from one API call as input for another.

### Example

```javascript
// Step 1: Create user
const createUser = pm.sendRequest({
    url: 'https://api.example.com/users',
    method: 'POST',
    body: { name: 'John', email: 'john@example.com' }
});

// Step 2: Use user ID to create order
const createOrder = pm.sendRequest({
    url: `https://api.example.com/users/${createUser.json().id}/orders`,
    method: 'POST',
    body: { product: 'Widget', quantity: 2 }
});

// Step 3: Verify order
pm.test("Order created", function () {
    pm.expect(createOrder.json().status).to.equal('pending');
});
```

## 11.11 Environment Variables

### What are they?

Variables that store configuration for different environments (dev, staging, production).

### Postman Environments

```json
{
  "name": "Staging",
  "values": [
    { "key": "baseUrl", "value": "https://staging.api.example.com" },
    { "key": "authToken", "value": "token123" },
    { "key": "timeout", "value": "5000" }
  ]
}
```

**Usage:** `{{baseUrl}}/api/users`

### Best Practices

- Never hardcode environment-specific values
- Use secrets management for sensitive data
- Version control environment configs (without secrets)
- Use different environments for different purposes

## 11.12 Automated API Testing

### Tools and Approaches

| Tool | Language | Best For |
|---|---|---|
| **Postman + Newman** | JavaScript | Quick automation, CI/CD |
| **REST Assured** | Java | Java projects, complex assertions |
| **Supertest** | JavaScript | Node.js APIs |
| **Karate** | Gherkin/Java | BDD-style API testing |
| **k6** | JavaScript | Performance + functional |

### Example — REST Assured (Java)

```java
@Test
public void testCreateUser() {
    given()
        .contentType(ContentType.JSON)
        .body("{\"name\":\"John\",\"email\":\"john@example.com\"}")
    .when()
        .post("/api/users")
    .then()
        .statusCode(201)
        .body("id", notNullValue())
        .body("name", equalTo("John"))
        .body("email", equalTo("john@example.com"));
}
```

### Example — Supertest (Node.js)

```javascript
const request = require('supertest');
const app = require('./app');

describe('POST /api/users', () => {
  it('should create user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ name: 'John', email: 'john@example.com' })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('John');
  });
});
```

## 11.13 Rate Limiting

### What is it?

API providers limit the number of requests a client can make in a time period to prevent abuse.

### Testing Rate Limiting

```javascript
// Send requests until rate limit hit
for (let i = 0; i < 100; i++) {
    const response = await request(app).get('/api/users');
    if (response.status === 429) {
        console.log('Rate limit hit at request', i);
        break;
    }
}

// Verify 429 response
pm.test("Rate limit returns 429", function () {
    pm.response.to.have.status(429);
});

// Verify Retry-After header
pm.test("Retry-After header present", function () {
    pm.expect(pm.response.headers.get('Retry-After')).to.exist;
});
```

## 11.14 API Security Testing

### Common API Vulnerabilities

| Vulnerability | Description | Test |
|---|---|---|
| **Broken Authentication** | Weak auth, token theft | Test token expiry, brute force |
| **Broken Access Control** | Unauthorized access to resources | Test IDOR, privilege escalation |
| **Injection** | SQL, NoSQL, command injection | Test malicious input |
| **Security Misconfiguration** | Default configs, verbose errors | Test error messages, headers |
| **Sensitive Data Exposure** | Unencrypted data, over-exposed fields | Test response fields, HTTPS |
| **Rate Limiting** | No rate limits | Test rapid requests |
| **Mass Assignment** | Excessive data binding | Test extra fields in request |

### Example — IDOR (Insecure Direct Object Reference)

```javascript
// User A can access User B's data by changing ID
// GET /api/users/123 (User A's data) → 200
// GET /api/users/456 (User B's data) → Should be 403, but returns 200 (vulnerable)
```

### Example — Mass Assignment

```javascript
// Request includes extra field that shouldn't be settable
POST /api/users
{
  "name": "John",
  "email": "john@example.com",
  "isAdmin": true  // Should not be settable by user
}

// If API accepts this → vulnerability
```

## 11.15 Module 11 — Exercises

1. Write a Postman collection for a "product CRUD" API (create, read, update, delete).
2. Test an API endpoint for SQL injection vulnerabilities.
3. Create a JWT token and test expiration, tampering, and missing token scenarios.
4. Write a k6 script to load test an API endpoint with 100 users.
5. Explain the difference between authentication and authorization with API examples.

---
# MODULE 12: DATABASE TESTING

## 12.1 What is Database Testing?

**Database testing** is the process of verifying that data is correctly stored, retrieved, updated, and deleted in the database. It ensures data integrity, accuracy, consistency, and reliability.

### Why it's critical

- Data is the most valuable asset of any application
- Database bugs can cause data loss, corruption, or incorrect calculations
- UI testing doesn't verify what's actually stored in the database
- Data integrity issues can have legal/financial consequences

### What to Test

- **CRUD operations:** Create, Read, Update, Delete
- **Data integrity:** No duplicates, no orphaned records
- **Constraints:** NOT NULL, UNIQUE, FOREIGN KEY, CHECK
- **Relationships:** Referential integrity between tables
- **Transactions:** ACID properties
- **Data types:** Correct storage of different data types
- **Performance:** Query optimization, indexing
- **Data migration:** Schema changes, data transformations

## 12.2 CRUD Testing

### Create (INSERT)

**Test cases:**
- Insert valid data → verify stored correctly
- Insert with NULL in NOT NULL field → error
- Insert with duplicate UNIQUE field → error
- Insert with invalid data type → error
- Insert with boundary values → verify accepted/rejected

```sql
-- Test: Insert valid user
INSERT INTO users (name, email, age) 
VALUES ('John Doe', 'john@example.com', 30);

-- Verify
SELECT * FROM users WHERE email = 'john@example.com';

-- Test: Insert with duplicate email (should fail if UNIQUE constraint)
INSERT INTO users (name, email, age) 
VALUES ('Jane Doe', 'john@example.com', 25);
-- Expected: ERROR: duplicate key value violates unique constraint
```

### Read (SELECT)

**Test cases:**
- Retrieve existing record → verify all fields correct
- Retrieve non-existent record → empty result
- Retrieve with filters → verify correct filtering
- Retrieve with sorting → verify correct order
- Retrieve with pagination → verify correct subset

```sql
-- Test: Retrieve user by ID
SELECT * FROM users WHERE id = 123;

-- Test: Retrieve users by age range
SELECT * FROM users WHERE age BETWEEN 18 AND 30;

-- Test: Retrieve with sorting
SELECT * FROM users ORDER BY name ASC;

-- Test: Retrieve with pagination
SELECT * FROM users LIMIT 10 OFFSET 20; -- Page 3, 10 per page
```

### Update (UPDATE)

**Test cases:**
- Update existing record → verify changes saved
- Update non-existent record → no error, no changes
- Update with invalid data → error
- Update with NULL in NOT NULL field → error
- Update multiple fields → verify all changed
- Update with WHERE clause → verify only matching records updated

```sql
-- Test: Update user age
UPDATE users SET age = 31 WHERE email = 'john@example.com';

-- Verify
SELECT age FROM users WHERE email = 'john@example.com'; -- Should be 31

-- Test: Update without WHERE (should affect all rows - dangerous!)
-- UPDATE users SET age = 25; -- WARNING: Updates ALL users
```

### Delete (DELETE)

**Test cases:**
- Delete existing record → verify removed
- Delete non-existent record → no error
- Delete with WHERE clause → verify only matching records deleted
- Delete with foreign key constraint → error if referenced
- Delete all records → verify all removed

```sql
-- Test: Delete user
DELETE FROM users WHERE id = 123;

-- Verify
SELECT * FROM users WHERE id = 123; -- Should return empty

-- Test: Delete with foreign key constraint
DELETE FROM users WHERE id = 456;
-- If orders reference this user → ERROR: violates foreign key constraint
```

## 12.3 Data Integrity

### What is data integrity?

Ensuring data is accurate, consistent, and reliable throughout its lifecycle.

### Types of Data Integrity

| Type | Description | Example |
|---|---|---|
| **Entity Integrity** | Each row has unique primary key | No duplicate IDs |
| **Referential Integrity** | Foreign keys reference valid records | Order can't reference non-existent user |
| **Domain Integrity** | Data meets constraints | Age must be 0-150 |
| **User-Defined Integrity** | Business rules | Email must be unique |

### Testing Data Integrity

```sql
-- Test: Primary key uniqueness
INSERT INTO users (id, name) VALUES (1, 'John');
INSERT INTO users (id, name) VALUES (1, 'Jane'); 
-- Expected: ERROR: duplicate key value violates primary key constraint

-- Test: Foreign key constraint
INSERT INTO orders (user_id, product) VALUES (999, 'Widget');
-- If user_id 999 doesn't exist → ERROR: violates foreign key constraint

-- Test: NOT NULL constraint
INSERT INTO users (name, email) VALUES ('John', NULL);
-- Expected: ERROR: null value violates not-null constraint

-- Test: CHECK constraint
INSERT INTO users (name, age) VALUES ('John', -5);
-- If CHECK (age >= 0) exists → ERROR: violates check constraint
```

## 12.4 Constraints

### Common Constraints

```sql
-- PRIMARY KEY
CREATE TABLE users (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(255)
);

-- UNIQUE
CREATE TABLE users (
    id INT PRIMARY KEY,
    email VARCHAR(255) UNIQUE
);

-- NOT NULL
CREATE TABLE users (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL
);

-- FOREIGN KEY
CREATE TABLE orders (
    id INT PRIMARY KEY,
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- CHECK
CREATE TABLE users (
    id INT PRIMARY KEY,
    age INT CHECK (age >= 0 AND age <= 150)
);

-- DEFAULT
CREATE TABLE users (
    id INT PRIMARY KEY,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Testing Constraints

For each constraint, test:
- Valid data → accepted
- Invalid data → rejected with appropriate error
- Boundary values → accepted/rejected correctly
- NULL handling → correct behavior

## 12.5 Relationships and Referential Integrity

### Relationship Types

| Relationship | Description | Example |
|---|---|---|
| **One-to-One** | One record relates to one record | User ↔ Profile |
| **One-to-Many** | One record relates to many | User → Orders |
| **Many-to-Many** | Many records relate to many | Students ↔ Courses |

### Testing Referential Integrity

```sql
-- Setup: Users and Orders tables
CREATE TABLE users (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE orders (
    id INT PRIMARY KEY,
    user_id INT,
    product VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Test 1: Insert order with valid user_id
INSERT INTO users (id, name) VALUES (1, 'John');
INSERT INTO orders (id, user_id, product) VALUES (1, 1, 'Widget');
-- Should succeed

-- Test 2: Insert order with invalid user_id
INSERT INTO orders (id, user_id, product) VALUES (2, 999, 'Widget');
-- Should fail: violates foreign key constraint

-- Test 3: Delete user who has orders
DELETE FROM users WHERE id = 1;
-- Should fail: violates foreign key constraint (if RESTRICT)
-- OR should cascade delete orders (if CASCADE)
```

### ON DELETE/UPDATE Actions

```sql
-- CASCADE: Delete related records
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE

-- SET NULL: Set foreign key to NULL
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL

-- RESTRICT: Prevent deletion (default)
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
```

**Testing:** Verify each action behaves correctly.

## 12.6 Transactions and ACID Properties

### What is a transaction?

A sequence of database operations treated as a single unit of work. Either all succeed or all fail.

### ACID Properties

| Property | Description | Test |
|---|---|---|
| **Atomicity** | All or nothing | If one operation fails, all rollback |
| **Consistency** | Data remains valid | Constraints maintained |
| **Isolation** | Concurrent transactions don't interfere | No dirty reads, phantom reads |
| **Durability** | Committed changes persist | Data survives crashes |

### Testing Transactions

```sql
-- Test Atomicity: Transfer money
BEGIN TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE id = 1; -- Debit
UPDATE accounts SET balance = balance + 100 WHERE id = 2; -- Credit
COMMIT;

-- If second UPDATE fails → ROLLBACK → first UPDATE also rolled back

-- Test Isolation: Concurrent transactions
-- Transaction A: BEGIN; UPDATE balance = 1000; (not committed)
-- Transaction B: SELECT balance; -- Should see old value (not 1000)

-- Test Durability: Crash recovery
-- Commit transaction → kill database → restart → data should persist
```

## 12.7 Data Consistency

### What is it?

Ensuring data is consistent across different tables, systems, or replicas.

### Testing Consistency

```sql
-- Test: Order total matches sum of order items
SELECT 
    o.id,
    o.total,
    SUM(oi.quantity * oi.price) as calculated_total
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, o.total
HAVING o.total != SUM(oi.quantity * oi.price);
-- Should return empty (all totals match)

-- Test: User's order count matches actual orders
SELECT 
    u.id,
    u.name,
    u.order_count,
    COUNT(o.id) as actual_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id, u.name, u.order_count
HAVING u.order_count != COUNT(o.id);
-- Should return empty
```

## 12.8 SQL Validation

### Common SQL Test Queries

```sql
-- Find duplicate records
SELECT email, COUNT(*) 
FROM users 
GROUP BY email 
HAVING COUNT(*) > 1;

-- Find NULL values in NOT NULL columns
SELECT * FROM users WHERE email IS NULL;

-- Find orphaned records (orders without users)
SELECT o.* 
FROM orders o
LEFT JOIN users u ON o.user_id = u.id
WHERE u.id IS NULL;

-- Find data type mismatches
SELECT * FROM users WHERE age NOT REGEXP '^[0-9]+$';

-- Find invalid email formats
SELECT * FROM users WHERE email NOT LIKE '%@%.%';

-- Find future dates in created_at
SELECT * FROM users WHERE created_at > NOW();
```

## 12.9 Database Performance Testing

### What to test

- **Query performance:** Execution time, index usage
- **Concurrent access:** Multiple users/transactions
- **Large datasets:** Performance with millions of records
- **Indexing:** Query optimization
- **Connection pooling:** Connection management

### Tools

- **EXPLAIN:** Analyze query execution plan
- **Performance Schema:** MySQL/MariaDB monitoring
- **pg_stat_statements:** PostgreSQL query statistics
- **JMeter:** Database load testing
- **Custom scripts:** Concurrent transaction testing

### Example — Query Performance Test

```sql
-- Before optimization
EXPLAIN SELECT * FROM users WHERE email = 'test@example.com';
-- Shows: Full table scan (slow for large tables)

-- After adding index
CREATE INDEX idx_users_email ON users(email);

EXPLAIN SELECT * FROM users WHERE email = 'test@example.com';
-- Shows: Index scan (fast)

-- Measure execution time
SELECT BENCHMARK(1000, SELECT * FROM users WHERE email = 'test@example.com');
```

## 12.10 MongoDB Testing Basics

### Key Differences from SQL

| Aspect | SQL | MongoDB |
|---|---|---|
| Structure | Tables, rows | Collections, documents |
| Schema | Fixed schema | Flexible schema |
| Relationships | Foreign keys | Embedded documents, references |
| Queries | SQL | JSON-like queries |

### MongoDB Test Queries

```javascript
// Insert document
db.users.insertOne({
  name: "John",
  email: "john@example.com",
  age: 30
});

// Find document
db.users.find({ email: "john@example.com" });

// Update document
db.users.updateOne(
  { email: "john@example.com" },
  { $set: { age: 31 } }
);

// Delete document
db.users.deleteOne({ email: "john@example.com" });

// Aggregation
db.users.aggregate([
  { $match: { age: { $gte: 18 } } },
  { $group: { _id: "$status", count: { $sum: 1 } } }
]);
```

### MongoDB Testing Considerations

- Schema validation (MongoDB 3.6+)
- Index performance
- Document size limits (16MB)
- Sharding and replication
- Data consistency in distributed setups

## 12.11 PostgreSQL Testing Basics

### Key Features to Test

- **Constraints:** CHECK, UNIQUE, FOREIGN KEY, EXCLUDE
- **JSON/JSONB:** Structured data storage
- **Full-text search:** Search functionality
- **Transactions:** ACID compliance
- **Views and materialized views:** Data aggregation
- **Triggers and functions:** Business logic in DB

### Example — PostgreSQL Test Queries

```sql
-- Test JSONB storage
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    attributes JSONB
);

INSERT INTO products (name, attributes) 
VALUES ('Laptop', '{"brand": "Dell", "ram": "16GB", "storage": "512GB"}');

-- Query JSONB
SELECT name, attributes->>'brand' as brand 
FROM products 
WHERE attributes->>'ram' = '16GB';

-- Test full-text search
CREATE TABLE articles (
    id SERIAL PRIMARY KEY,
    title TEXT,
    content TEXT,
    search_vector TSVECTOR
);

SELECT * FROM articles 
WHERE search_vector @@ to_tsquery('postgresql & testing');

-- Test transaction rollback
BEGIN;
INSERT INTO users (name, email) VALUES ('John', 'john@example.com');
ROLLBACK; -- Should undo the insert
```

## 12.12 Module 12 — Exercises

1. Write SQL queries to test CRUD operations for a "products" table.
2. Create test cases for foreign key constraint violations.
3. Write a query to find all orders with incorrect totals.
4. Explain how you'd test transaction rollback in a banking system.
5. Design MongoDB test cases for a "user profiles" collection.

---
# MODULE 13: PERFORMANCE AND SECURITY TESTING

## PART A: PERFORMANCE TESTING

### 13.1 Key Performance Metrics

| Metric | Definition | Good Value | Example |
|---|---|---|---|
| **Response Time** | Time to respond to request | < 2s | API returns in 500ms |
| **Throughput** | Requests per second | Depends on capacity | 1000 req/s |
| **Latency** | Network delay | < 100ms | Ping time |
| **Concurrent Users** | Simultaneous users | System capacity | 5000 users |
| **CPU Utilization** | CPU usage % | < 80% | Server at 60% |
| **Memory Usage** | RAM usage | < 80% | 4GB of 8GB |
| **Error Rate** | Failed requests % | < 1% | 0.5% errors |

### 13.2 Performance Testing Process

```mermaid
flowchart LR
    A[Define Requirements] --> B[Identify Bottlenecks] --> C[Design Test Scenarios] --> D[Prepare Test Data] --> E[Execute Tests] --> F[Analyze Results] --> G[Optimize] --> H[Retest]
```

### Step-by-Step

1. **Define performance requirements:** Response time, throughput, concurrent users
2. **Identify bottlenecks:** Database, network, application code, third-party services
3. **Design test scenarios:** Load, stress, spike, endurance, scalability
4. **Prepare test data:** Sufficient data volume, realistic distribution
5. **Execute tests:** Gradually increase load, monitor metrics
6. **Analyze results:** Identify performance issues
7. **Optimize:** Fix bottlenecks, optimize queries, scale resources
8. **Retest:** Verify improvements

### 13.3 Bottlenecks

### What is a bottleneck?

A component that limits overall system performance.

### Common Bottlenecks

| Component | Symptoms | Solutions |
|---|---|---|
| **Database** | Slow queries, high CPU | Indexing, query optimization, caching |
| **Application Code** | High CPU, memory leaks | Code optimization, profiling |
| **Network** | High latency, packet loss | CDN, compression, connection pooling |
| **Third-party APIs** | Slow external calls | Caching, async processing, fallback |
| **Server Resources** | High CPU/memory/disk | Scaling, optimization, load balancing |

### Identifying Bottlenecks

- **Monitoring:** CPU, memory, disk, network metrics
- **Profiling:** Application performance profiling
- **Database analysis:** Slow query logs, EXPLAIN plans
- **APM tools:** Application Performance Monitoring (New Relic, Datadog)

### 13.4 Memory Leaks

### What is a memory leak?

Memory that is allocated but never released, causing memory usage to grow over time until the application crashes.

### How to detect

- Monitor memory usage over time (should stabilize)
- Use heap dumps and analysis tools
- Load test with endurance testing
- Look for steadily increasing memory graph

### Example — Memory Leak Detection

```
Hour 1: Memory = 500MB
Hour 2: Memory = 520MB
Hour 3: Memory = 545MB
Hour 4: Memory = 580MB
Hour 5: Memory = 620MB
...continues growing → Memory leak
```

### Common Causes

- Unclosed database connections
- Event listeners not removed
- Circular references
- Large objects kept in memory
- Caches that never evict

## PART B: SECURITY TESTING

### 13.5 Security Testing Objectives

- Identify vulnerabilities before attackers do
- Protect data confidentiality, integrity, availability
- Ensure compliance with security standards
- Build customer trust

### 13.6 Authentication Testing

### What to test

| Test | Description | Example |
|---|---|---|
| **Weak passwords** | System accepts weak passwords | "password", "123456" |
| **Brute force** | System allows unlimited login attempts | No account lockout |
| **Session management** | Session fixation, hijacking | Session ID in URL |
| **Password reset** | Insecure reset process | Predictable reset tokens |
| **MFA bypass** | MFA can be bypassed | Skip MFA step |
| **Credential stuffing** | Stolen credentials work | No rate limiting |

### Example — Authentication Test Cases

```markdown
Test Case: Verify account lockout after failed attempts
Steps:
1. Enter wrong password 5 times
2. Verify account is locked
3. Verify lockout message displayed
4. Verify user cannot login even with correct password
5. Verify unlock after specified time or admin action

Test Case: Verify password complexity requirements
Steps:
1. Attempt to set password "password" → should fail
2. Attempt to set password "Password1" → should fail (no special char)
3. Attempt to set password "Password@123" → should succeed
```

### 13.7 Authorization Testing

### What to test

| Test | Description | Example |
|---|---|---|
| **Privilege escalation** | User accesses higher privilege resources | Regular user accesses admin panel |
| **IDOR** | Access other users' data by changing ID | User A accesses User B's orders |
| **Role-based access** | Users can only access permitted resources | Viewer can't edit |
| **Function-level access** | Users can't access unauthorized functions | User can't delete others' data |

### Example — Authorization Test Cases

```markdown
Test Case: Verify user cannot access admin functions
Steps:
1. Login as regular user
2. Try to access /admin/dashboard
3. Verify 403 Forbidden or redirect to login

Test Case: Verify IDOR protection
Steps:
1. Login as User A
2. Note User A's order ID (e.g., /orders/123)
3. Try to access User B's order (/orders/456)
4. Verify 403 Forbidden or "Access denied"
```

### 13.8 Input Validation

### What to test

- **SQL Injection:** Malicious SQL in input fields
- **XSS (Cross-Site Scripting):** Malicious scripts in input
- **Command Injection:** Malicious commands in input
- **Path Traversal:** Directory traversal attempts
- **Buffer Overflow:** Excessively long inputs

### Example — SQL Injection Test

```markdown
Test Case: Verify SQL injection protection in login
Steps:
1. Enter username: admin' OR '1'='1' --
2. Enter any password
3. Click Login

Expected: Login fails, no SQL error, no unauthorized access
Actual (vulnerable): Login succeeds → SQL injection vulnerability
```

### Example — XSS Test

```markdown
Test Case: Verify XSS protection in comment field
Steps:
1. Enter comment: <script>alert('XSS')</script>
2. Submit comment
3. View comment

Expected: Script is escaped or sanitized, no alert box
Actual (vulnerable): Alert box appears → XSS vulnerability
```

### 13.9 OWASP Top 10 (2021)

The OWASP Top 10 is the standard checklist for web application security.

| Rank | Vulnerability | Description | Test |
|---|---|---|---|
| **A01** | Broken Access Control | Unauthorized access to resources | IDOR, privilege escalation |
| **A02** | Cryptographic Failures | Weak encryption, data exposure | Check encryption, HTTPS |
| **A03** | Injection | SQL, NoSQL, command injection | Malicious input testing |
| **A04** | Insecure Design | Design flaws | Threat modeling |
| **A05** | Security Misconfiguration | Default configs, verbose errors | Config review |
| **A06** | Vulnerable Components | Outdated dependencies | Dependency scanning |
| **A07** | Authentication Failures | Weak auth, session issues | Auth testing |
| **A08** | Software/Data Integrity | Unsigned updates, insecure CI/CD | Integrity checks |
| **A09** | Logging/Monitoring | Insufficient logging | Log review |
| **A10** | SSRF | Server-Side Request Forgery | URL manipulation |

### 13.10 Security Testing Process

```mermaid
flowchart LR
    A[Define Scope] --> B[Identify Assets] --> C[Threat Modeling] --> D[Automated Scanning] --> E[Manual Testing] --> F[Vulnerability Assessment] --> G[Reporting] --> H[Remediation] --> I[Retest]
```

### Step-by-Step

1. **Define scope:** What to test, what to exclude
2. **Identify assets:** Data, systems, users to protect
3. **Threat modeling:** Identify potential threats and attack vectors
4. **Automated scanning:** Use tools (ZAP, Burp) for initial scan
5. **Manual testing:** Test identified vulnerabilities manually
6. **Vulnerability assessment:** Prioritize by severity and exploitability
7. **Reporting:** Document findings with evidence
8. **Remediation:** Fix vulnerabilities
9. **Retest:** Verify fixes

## 13.11 Module 13 — Exercises

1. Design a performance test plan for an e-commerce checkout (5000 concurrent users).
2. Write test cases for authentication security (brute force, session hijacking).
3. Explain how you'd test for SQL injection in a search feature.
4. Create a security test checklist for a REST API.
5. Identify 5 potential bottlenecks in a web application and how to test for each.

---
# MODULE 14: ADVANCED TESTING CONCEPTS

## 14.1 Test Pyramid

### What is it?

A model representing the ideal distribution of tests across different levels — many unit tests at the bottom, fewer integration tests in the middle, fewest E2E tests at the top.

```mermaid
graph TD
    A[E2E Tests<br/>Few, Slow, Expensive] --> B[Integration/API Tests<br/>Medium, Moderate] --> C[Unit Tests<br/>Many, Fast, Cheap]
```

### Why it matters

- **Speed:** Unit tests run in milliseconds, E2E in minutes
- **Cost:** Unit tests are cheap to write and maintain
- **Reliability:** Unit tests are less flaky than E2E
- **Feedback:** Fast feedback loop with unit tests

### Ideal Distribution

| Level | % of Tests | Execution Time | Cost |
|---|---|---|---|
| **Unit** | 70% | Milliseconds | Low |
| **Integration** | 20% | Seconds | Medium |
| **E2E** | 10% | Minutes | High |

### Anti-pattern: Ice Cream Cone

```mermaid
graph TD
    A[Manual/E2E Tests<br/>Many, Slow] --> B[Integration Tests<br/>Few] --> C[Unit Tests<br/>Very Few]
```

This is bad — too many slow, expensive tests at the top.

## 14.2 Testing Trophy

### What is it?

A modern alternative to the test pyramid, proposed by Kent C. Dodds. Emphasizes integration tests over unit tests for frontend applications.

```mermaid
graph TD
    A[E2E Tests<br/>Few] --> B[Integration Tests<br/>Many] --> C[Unit Tests<br/>Some] --> D[Static Tests<br/>Many]
```

### Why it exists

- Modern frontend frameworks make unit testing less valuable
- Integration tests catch more real-world issues
- Static analysis (ESLint, TypeScript) catches many issues without runtime tests

### When to use Trophy vs Pyramid

- **Pyramid:** Backend-heavy, API-driven applications
- **Trophy:** Frontend-heavy, React/Vue/Angular applications

## 14.3 Shift Left Testing

### What is it?

Moving testing activities earlier in the software development lifecycle — "shifting" testing "left" on the timeline.

### Why?

- Bugs found early are cheaper to fix
- Prevents defects rather than detecting them
- Improves quality from the start

### Activities Shifted Left

| Traditional | Shift Left |
|---|---|
| Testing after development | Testing during requirements/design |
| QA at the end | QA involved from day one |
| Bug fixes after release | Prevention through early involvement |
| Manual testing only | Automated testing early |

### Examples

- **Requirements review:** Testers review requirements for testability
- **Design review:** Testers identify testability issues in design
- **Unit testing:** Developers write tests before/alongside code
- **CI/CD:** Automated tests run on every commit
- **Static analysis:** Code quality checks in IDE

### Benefits

- Fewer defects reach production
- Lower cost of quality
- Faster feedback
- Better collaboration

## 14.4 Shift Right Testing

### What is it?

Testing in production or production-like environments — "shifting" testing "right" on the timeline.

### Why?

- Some issues only appear in production
- Real user data and traffic patterns
- Continuous validation after release

### Activities Shifted Right

| Activity | Description |
|---|---|
| **Synthetic monitoring** | Automated checks in production |
| **A/B testing** | Test features with real users |
| **Canary releases** | Gradual rollout to subset of users |
| **Chaos engineering** | Intentionally break things to test resilience |
| **User feedback** | In-app feedback, surveys |

### Examples

- **Synthetic monitoring:** Automated script checks login every 5 minutes in production
- **A/B testing:** 50% users see new checkout, 50% see old — compare metrics
- **Canary release:** Deploy to 1% of users first, monitor, then full rollout

## 14.5 Continuous Testing

### What is it?

Testing that happens continuously throughout the development pipeline — on every commit, every build, every deployment.

### How it works

```mermaid
flowchart LR
    A[Code Commit] --> B[Unit Tests] --> C[Integration Tests] --> D[Build] --> E[Deploy to Staging] --> F[E2E Tests] --> G[Deploy to Production] --> H[Smoke Tests] --> I[Synthetic Monitoring]
```

### Benefits

- Immediate feedback on code changes
- Early defect detection
- Faster release cycles
- Confidence in every deployment

### Requirements

- Automated test suite
- CI/CD pipeline
- Test environments
- Fast test execution
- Reliable tests (low flakiness)

## 14.6 Risk-Based Testing

### What is it?

Prioritizing testing based on risk — probability of failure × impact of failure.

### Process

1. **Identify risks:** What could go wrong?
2. **Assess probability:** How likely is it?
3. **Assess impact:** How severe if it happens?
4. **Calculate risk score:** Probability × Impact
5. **Prioritize:** High risk = high priority
6. **Execute:** Test high-risk areas first and most thoroughly

### Risk Assessment Matrix

```
                    IMPACT
              Low     Medium    High     Critical
PROBABILITY
High          Med     High      Crit     Crit
Medium        Low     Med       High     High
Low           Low     Low       Med      Med
```

### Example — E-commerce Release

| Feature | Probability | Impact | Risk Score | Priority |
|---|---|---|---|---|
| Payment processing | High | Critical | 16 | P0 |
| User login | Medium | High | 8 | P1 |
| Product search | Low | Medium | 2 | P2 |
| Wishlist | Low | Low | 1 | P3 |

**Result:** Test payment first, thoroughly. Wishlist last, minimally.

## 14.7 Code Coverage

### What is it?

A metric that measures how much of the code is executed by tests.

### Types of Coverage

| Type | Measures | Example |
|---|---|---|
| **Statement Coverage** | % of statements executed | 85% of lines executed |
| **Branch Coverage** | % of branches (if/else) executed | Both true and false paths tested |
| **Function Coverage** | % of functions called | All functions tested |
| **Line Coverage** | % of lines executed | Same as statement |
| **Path Coverage** | % of all possible paths | All combinations tested |

### Why it matters

- Identifies untested code
- Helps prioritize testing
- Indicates test thoroughness

### Limitations

- 100% coverage ≠ bug-free (tests may be inadequate)
- Can lead to testing for coverage, not quality
- Doesn't measure test quality

### Tools

- **JavaScript:** Istanbul, Jest coverage, Vitest coverage
- **Java:** JaCoCo, Cobertura
- **Python:** coverage.py, pytest-cov

## 14.8 Mutation Testing

### What is it?

Testing the quality of tests by introducing small changes (mutations) to code and checking if tests catch them.

### How it works

1. Take original code
2. Introduce mutation (change `>` to `>=`, `+` to `-`, etc.)
3. Run tests
4. If tests fail → mutation killed (good)
5. If tests pass → mutation survived (bad — tests inadequate)

### Example

```javascript
// Original
function isAdult(age) {
  return age >= 18;
}

// Mutation
function isAdult(age) {
  return age > 18;  // Changed >= to >
}

// If tests don't catch this → tests inadequate
```

### Why it matters

- Measures test effectiveness, not just coverage
- Identifies weak tests
- Encourages better test design

### Tools

- **JavaScript:** Stryker
- **Java:** PIT
- **Python:** mutmut

## 14.9 Mocking and Stubbing

### What are they?

**Mocking:** Creating fake objects that simulate real objects' behavior.

**Stubbing:** Providing canned responses for method calls.

### Why needed?

- Isolate unit under test
- Avoid external dependencies (database, API, file system)
- Control test environment
- Speed up tests

### Example — Mocking (Jest)

```javascript
// Mock API call
jest.mock('./api', () => ({
  fetchUser: jest.fn(() => Promise.resolve({ id: 1, name: 'John' }))
}));

// Use mock in test
const user = await fetchUser(1);
expect(user.name).toBe('John');
```

### Example — Stubbing (Sinon)

```javascript
// Stub database call
const stub = sinon.stub(Database.prototype, 'findUser')
  .returns(Promise.resolve({ id: 1, name: 'John' }));

// Test uses stubbed response
const user = await database.findUser(1);
expect(user.name).toBe('John');
```

## 14.10 Fixtures

### What is it?

Pre-defined test data or setup that's used across multiple tests.

### Example — PyTest Fixture

```python
import pytest

@pytest.fixture
def sample_user():
    return {
        "id": 1,
        "name": "John",
        "email": "john@example.com"
    }

def test_user_creation(sample_user):
    assert sample_user["name"] == "John"

def test_user_email(sample_user):
    assert "@" in sample_user["email"]
```

## 14.11 Test Isolation

### What is it?

Each test runs independently — no test depends on another test's state.

### Why it matters

- Tests can run in any order
- Tests can run in parallel
- Easier to debug failures
- More reliable

### How to achieve

- Clean up test data after each test
- Reset application state
- Use unique test data for each test
- Mock external dependencies
- Avoid shared state

## 14.12 Test Doubles

### What are they?

Generic term for any object that stands in for a real object during testing.

| Type | Purpose | Example |
|---|---|---|
| **Dummy** | Passed but not used | Placeholder parameter |
| **Fake** | Working implementation, simplified | In-memory database |
| **Stub** | Returns canned responses | Mock API response |
| **Spy** | Records calls made to it | Track method calls |
| **Mock** | Verifies interactions | Verify method called with args |

## 14.13 Contract Testing

### What is it?

Testing that API contracts (request/response formats) are maintained between services.

### Why?

- Microservices need to communicate reliably
- API changes can break consumers
- Contract testing catches breaking changes early

### Tools

- **Pact** — Consumer-driven contract testing
- **Spring Cloud Contract** — For Spring applications

### Example — Pact Contract Test

```javascript
// Consumer test
const { Pact } = require('@pact-foundation/pact');

const provider = new Pact({
  consumer: 'UserService',
  provider: 'AuthService',
  port: 1234,
  logLevel: 'INFO',
  dir: './pacts',
  logDir: './pacts/logs',
  spec: 2,
});

provider
  .given('a user exists')
  .uponReceiving('a request for user details')
  .withRequest({
    method: 'GET',
    path: '/users/1',
    headers: { Accept: 'application/json' },
  })
  .willRespondWith({
    status: 200,
    body: {
      id: 1,
      name: 'John',
      email: 'john@example.com',
    },
  });
```

## 14.14 Component Testing

### What is it?

Testing individual UI components in isolation — faster than E2E, more realistic than unit tests.

### When to use

- Frontend applications
- Testing component behavior
- Faster feedback than E2E

### Tools

- **React:** React Testing Library, Enzyme
- **Vue:** Vue Test Utils
- **Angular:** Angular Testing

### Example — React Component Test

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import LoginForm from './LoginForm';

test('login form submits with valid data', () => {
  render(<LoginForm onSubmit={mockSubmit} />);
  
  fireEvent.change(screen.getByLabelText('Email'), {
    target: { value: 'test@example.com' }
  });
  
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'password123' }
  });
  
  fireEvent.click(screen.getByText('Login'));
  
  expect(mockSubmit).toHaveBeenCalledWith({
    email: 'test@example.com',
    password: 'password123'
  });
});
```

## 14.15 Parallel Testing

### What is it?

Running multiple tests simultaneously to reduce execution time.

### Benefits

- Faster test execution
- Better resource utilization
- Shorter feedback loop

### Challenges

- Test interference (shared state)
- Resource contention
- Flaky tests (timing issues)

### How to achieve

- Stateless tests
- Unique test data
- Proper synchronization
- Distributed execution
- Cloud services (BrowserStack, Sauce Labs)

## 14.16 CI/CD Testing

### What is it?

Integrating testing into continuous integration and continuous deployment pipelines.

### Pipeline Stages

```mermaid
flowchart LR
    A[Code Commit] --> B[Unit Tests] --> C[Integration Tests] --> D[Build] --> E[Deploy to Staging] --> F[E2E Tests] --> G[Deploy to Production] --> H[Smoke Tests]
```

### Benefits

- Immediate feedback
- Early defect detection
- Automated quality gates
- Faster releases
- Consistent testing

## 14.17 Test Environment Management

### What is it?

Managing test environments (dev, QA, staging, production) to ensure consistency and availability.

### Challenges

- Environment drift (config differences)
- Data management (test data setup/cleanup)
- Resource allocation (multiple teams need environments)
- Third-party dependencies (test vs production APIs)

### Best Practices

- Infrastructure as Code (IaC)
- Containerization (Docker)
- Environment configuration management
- Automated environment setup/teardown
- Data seeding and cleanup scripts

## 14.18 Module 14 — Exercises

1. Explain the test pyramid and why it's important. When would you use the testing trophy instead?
2. What is shift-left testing? Give 3 examples of activities shifted left.
3. Explain code coverage vs mutation testing. Why is mutation testing better for measuring test quality?
4. Design a contract test between two microservices.
5. Explain how you'd achieve test isolation in a test suite.

---
# MODULE 15: PROFESSIONAL QA WORKFLOW

## 15.1 How Testing Works in Real Companies

Modern software companies use Agile methodologies (Scrum, Kanban) with testing embedded throughout the process — not as a separate phase at the end.

## 15.2 Agile, Scrum, Sprint — Explained

### Agile

**Agile** is a methodology for software development that values:
- Individuals and interactions over processes and tools
- Working software over comprehensive documentation
- Customer collaboration over contract negotiation
- Responding to change over following a plan

### Scrum

**Scrum** is the most popular Agile framework. It organizes work into time-boxed iterations called **Sprints**.

### Sprint

A **Sprint** is a fixed time period (usually 2 weeks) during which a set of work is completed.

```mermaid
flowchart LR
    A[Sprint Planning] --> B[Sprint Execution<br/>Daily Standups] --> C[Sprint Review] --> D[Sprint Retrospective] --> A
```

### Key Scrum Roles

| Role | Responsibility |
|---|---|
| **Product Owner** | Defines priorities, accepts/rejects work |
| **Scrum Master** | Facilitates process, removes blockers |
| **Development Team** | Includes developers AND testers |
| **QA Engineer** | Part of development team, embedded testing |

## 15.3 User Story

### What is it?

A description of a feature from the user's perspective.

### Format

```
As a [user type],
I want [feature],
So that [benefit].
```

### Example

```
As a registered user,
I want to reset my password via email,
So that I can regain access if I forget it.
```

## 15.4 Acceptance Criteria

### What is it?

Specific conditions that must be met for a user story to be considered "done."

### Example — Password Reset User Story

**User Story:** As a registered user, I want to reset my password via email, so that I can regain access if I forget it.

**Acceptance Criteria:**
1. User can click "Forgot Password" on login page
2. User enters registered email address
3. System sends password reset email within 5 minutes
4. Reset link expires after 24 hours
5. User can set new password via reset link
6. New password must meet complexity requirements
7. User can login with new password
8. Old password no longer works
9. Reset link can only be used once
10. Invalid/expired link shows appropriate error message

## 15.5 Definition of Done (DoD)

### What is it?

A shared understanding of what "done" means for a piece of work. Applies to all team members.

### Example — DoD for a Feature

- [ ] Code written and reviewed
- [ ] Unit tests written and passing (>80% coverage)
- [ ] Integration tests passing
- [ ] Manual testing completed
- [ ] All acceptance criteria met
- [ ] No open bugs (or only accepted low-severity)
- [ ] Documentation updated
- [ ] Deployed to staging
- [ ] Product Owner approval
- [ ] No regressions in related features

## 15.6 QA Workflow in a Sprint

### Sprint Planning (Day 1)

**QA activities:**
- Review user stories with team
- Ask clarifying questions about acceptance criteria
- Estimate testing effort
- Identify risks and dependencies
- Plan test approach
- Identify test data needs

**Output:** Test plan for the sprint, test case outline

### Sprint Execution (Days 2-10)

**Daily activities:**
- **Morning:** Check overnight automated test results
- **Story pickup:** Developer marks story "Ready for Testing"
- **Testing:** Execute test cases, find bugs
- **Bug reporting:** Log defects in Jira
- **Retesting:** Verify fixes
- **Standup:** Report progress, blockers

**Parallel work:**
- While developers code Story A, QA tests Story B
- QA writes test cases for Story C while it's being developed

### Sprint Review (Day 11)

**QA activities:**
- Demo completed stories
- Present testing results
- Discuss quality metrics
- Gather feedback

### Sprint Retrospective (Day 11)

**QA activities:**
- Discuss what went well in testing
- Identify testing process improvements
- Action items for next sprint

### Sprint End (Day 12)

**QA activities:**
- Final regression testing
- Update test documentation
- Sprint metrics review
- Plan for next sprint

## 15.7 Test Estimation

### What is it?

Estimating the effort required for testing activities.

### Estimation Techniques

| Technique | Description | When to Use |
|---|---|---|
| **Expert Judgment** | Experienced tester estimates | Quick, simple projects |
| **Three-Point Estimation** | Optimistic + Pessimistic + Most Likely | Uncertain projects |
| **Function Point Analysis** | Based on complexity | Large projects |
| **Use Case Points** | Based on use cases | Requirements-based |
| **Historical Data** | Based on past projects | Similar projects |

### Example — Three-Point Estimation

For testing a login feature:
- **Optimistic (O):** 2 days
- **Pessimistic (P):** 5 days
- **Most Likely (M):** 3 days

**Estimated effort (PERT):**
```
E = (O + 4M + P) / 6
E = (2 + 4×3 + 5) / 6
E = (2 + 12 + 5) / 6
E = 19 / 6
E = 3.17 days ≈ 3.5 days
```

## 15.8 Test Planning in Agile

### Sprint Test Plan (Lightweight)

```markdown
# Sprint Test Plan — Sprint 23

## Scope
- User registration
- Password reset
- Profile management

## Approach
- Manual testing for new features
- Automated regression for existing features
- API testing for backend
- Exploratory testing for UX

## Resources
- 1 QA Engineer
- 2 Days testing effort
- Staging environment
- Test data: 100 test users

## Risks
- Third-party email service instability
- Payment gateway integration delays

## Entry Criteria
- All stories moved to "In Review"
- Code deployed to staging
- Test data ready

## Exit Criteria
- All test cases executed
- 0 open P0/P1 defects
- Regression suite passing
- Product Owner sign-off
```

## 15.9 Daily Testing Routine

### Morning (9:00 AM)

- Check overnight automated test results
- Review new bugs assigned
- Check emails/Slack for updates
- Plan day's testing activities

### Mid-Morning (10:00 AM - 12:00 PM)

- Pick up stories ready for testing
- Execute test cases
- Report bugs
- Retest fixed bugs

### Afternoon (1:00 PM - 5:00 PM)

- Continue testing
- Write test cases for upcoming stories
- Update test documentation
- Attend meetings (standup, story refinement)

### End of Day (5:00 PM)

- Update Jira with test status
- Report progress in standup
- Plan tomorrow's activities
- Hand off blockers

## 15.10 Bug Reporting Workflow

```mermaid
flowchart LR
    A[Tester finds bug] --> B[Create bug in Jira] --> C[Assign to developer] --> D[Developer fixes] --> E[Mark as Fixed] --> F[Tester retests] --> G{Pass?} -->|Yes| H[Close bug] --> I[Regression test] -->|No| J[Reopen bug]
```

### Communication Channels

- **Jira:** Formal bug tracking
- **Slack/Teams:** Quick questions, clarifications
- **Daily standup:** Progress updates, blockers
- **Story refinement:** Clarify requirements before coding

## 15.11 Regression Testing in Agile

### Challenge

With frequent releases (every 2 weeks), full regression is time-consuming.

### Strategies

| Strategy | Description | When to Use |
|---|---|---|
| **Full regression** | Test everything | Major releases |
| **Partial regression** | Test affected areas | Most sprints |
| **Smoke + targeted** | Critical paths + changed areas | Every sprint |
| **Risk-based** | High-risk areas first | Time-constrained |
| **Automated regression** | Run automated suite | Every commit |

### Example — Sprint Regression

- **Smoke tests:** 20 critical tests (30 min)
- **Affected module tests:** Login module changed → test all login scenarios (2 hours)
- **Integration tests:** Login + registration interaction (1 hour)
- **Total:** ~3.5 hours vs 2 days for full regression

## 15.12 Release Testing

### Pre-Release Checklist

- [ ] All stories for release completed
- [ ] All acceptance criteria met
- [ ] All P0/P1 defects resolved
- [ ] Full regression suite passing
- [ ] Performance tests passing
- [ ] Security tests passing
- [ ] UAT completed and signed off
- [ ] Documentation updated
- [ ] Deployment plan ready
- [ ] Rollback plan ready

### Release Day Activities

- Deploy to production
- Run smoke tests
- Monitor for issues
- Be ready to rollback
- Communicate status to stakeholders

## 15.13 Production Validation

### What is it?

Verifying that the deployed software works correctly in production.

### Activities

- **Smoke testing:** Critical functions work
- **Synthetic monitoring:** Automated checks every few minutes
- **Error monitoring:** Track errors, crashes
- **Performance monitoring:** Response times, throughput
- **User feedback:** Monitor support tickets, app reviews

### Tools

- **Sentry:** Error tracking
- **Datadog/New Relic:** APM and monitoring
- **Pingdom/UptimeRobot:** Uptime monitoring
- **Custom scripts:** Synthetic checks

## 15.14 QA Sign-off

### What is it?

Formal approval from QA that the software is ready for release.

### Sign-off Criteria

- All test cases executed
- All acceptance criteria met
- Defects resolved or accepted
- Non-functional requirements met
- UAT approved
- Documentation complete
- No critical issues

### Sign-off Document

```markdown
# QA Sign-off — Release v2.3.1

## Release Information
- Version: v2.3.1
- Release Date: 2024-01-29
- QA Lead: John Doe

## Testing Summary
- Test cases: 450 total, 445 executed
- Pass rate: 95.2%
- Defects: 23 found, 21 fixed, 2 deferred (low severity)

## Quality Assessment
- Functional: PASS
- Performance: PASS
- Security: PASS
- Usability: PASS
- Compatibility: PASS

## Deferred Items
- BUG-003: Session timeout too short (Low, scheduled for v2.3.2)
- BUG-007: Typo in error message (Low, scheduled for v2.3.2)

## Recommendation
APPROVED for release

## Sign-off
- QA Lead: John Doe — 2024-01-28
- Product Owner: Jane Smith — 2024-01-28
- Release Manager: Bob Johnson — 2024-01-29
```

## 15.15 Module 15 — Exercises

1. Explain the Scrum process and QA's role in each ceremony.
2. Write acceptance criteria for a "file upload" user story.
3. Create a sprint test plan for a "shopping cart" feature.
4. Explain how you'd handle regression testing with limited time.
5. Design a QA sign-off document for a release.

---
# MODULE 16: BEST PRACTICES AND COMMON MISTAKES

## 16.1 Professional Testing Best Practices

### Test Planning

- **Start early:** Involve testers from requirements phase
- **Be thorough:** Cover all requirements, edge cases, negative scenarios
- **Prioritize:** Focus on high-risk, high-impact areas first
- **Document:** Maintain clear test documentation
- **Review:** Regularly review and update test plans

### Test Case Writing

- **Be specific:** Clear steps, unambiguous expected results
- **Be independent:** Each test case should stand alone
- **Be maintainable:** Use consistent format, avoid duplication
- **Be realistic:** Use real-world scenarios and data
- **Be comprehensive:** Include positive, negative, boundary cases

### Test Execution

- **Be systematic:** Follow test cases methodically
- **Be accurate:** Record actual results precisely
- **Be thorough:** Don't skip steps or assume results
- **Be communicative:** Report bugs clearly and promptly
- **Be flexible:** Adapt to changing requirements

### Defect Management

- **Report promptly:** Don't delay bug reporting
- **Report clearly:** Detailed reproduction steps
- **Verify fixes:** Always retest after fixes
- **Track status:** Keep bug status updated
- **Communicate:** Collaborate with developers

### Automation

- **Automate wisely:** Focus on high-value, repetitive tests
- **Maintain quality:** Keep test scripts clean and readable
- **Handle flakiness:** Fix flaky tests promptly
- **Version control:** Track all test scripts
- **Document:** Explain test purposes and setup

### Collaboration

- **Communicate early:** Clarify requirements, raise concerns
- **Collaborate:** Work closely with developers, product owners
- **Share knowledge:** Mentor junior testers, document learnings
- **Be proactive:** Identify risks, suggest improvements

## 16.2 Writing Maintainable Test Cases

### Principles

1. **Single responsibility:** One test case = one verification point
2. **Clear naming:** Descriptive titles that explain what's tested
3. **Consistent format:** Follow organizational standards
4. **Avoid duplication:** Reuse test cases where possible
5. **Version control:** Track changes over time
6. **Documentation:** Explain complex scenarios

### Example — Good vs Bad Test Case

**Bad:**
```markdown
Test Case: Test login
Steps:
1. Go to website
2. Login
3. Check if works
Expected: Works
```

**Good:**
```markdown
Test Case ID: TC_LOGIN_001
Title: Verify user can login with valid credentials
Module: Authentication
Priority: High
Preconditions: User account exists with valid credentials
Steps:
1. Navigate to https://app.example.com/login
2. Enter "test@example.com" in email field
3. Enter "Test@123" in password field
4. Click "Login" button
Expected Result:
- User redirected to /dashboard
- Welcome message displays user's name
- Session cookie is set
Test Data: test@example.com / Test@123
```

## 16.3 Avoiding Duplicate Tests

### Why duplicates are bad

- Wastes time and resources
- Maintenance burden (fix same bug in multiple places)
- Inflated metrics (false sense of coverage)
- Confusing reports

### How to avoid

1. **Review before writing:** Check if similar test exists
2. **Use RTM:** Trace requirements to test cases
3. **Centralize test cases:** Single source of truth
4. **Regular cleanup:** Remove obsolete/duplicate tests
5. **Naming conventions:** Consistent naming helps identify duplicates

## 16.4 Selecting High-Value Test Cases

### Prioritization Criteria

| Criterion | Weight | Example |
|---|---|---|
| **Business impact** | High | Payment processing |
| **Risk** | High | New, complex features |
| **Frequency of use** | Medium | Login (used daily) |
| **Complexity** | Medium | Multi-step workflows |
| **Regulatory** | High | Compliance requirements |
| **Historical bugs** | Medium | Areas with past defects |

### Test Case Selection Process

1. **Map to requirements:** Every requirement needs coverage
2. **Identify critical paths:** Most important user journeys
3. **Assess risk:** High-risk areas get more coverage
4. **Consider constraints:** Time, resources, environment
5. **Prioritize:** P0 > P1 > P2 > P3

## 16.5 Reducing Flaky Tests

### Root Causes

| Cause | Solution |
|---|---|
| **Timing issues** | Proper waits, conditional synchronization |
| **Test data conflicts** | Isolated test data, unique identifiers |
| **Environment instability** | Stable environments, dedicated resources |
| **Third-party dependencies** | Mocks, stubs, retries |
| **Parallel execution issues** | Proper isolation, resource management |
| **UI changes** | Robust locators, abstraction layers |

### Prevention Strategies

1. **Invest in stability:** Fix flaky tests immediately
2. **Root cause analysis:** Don't just retry, find why
3. **Test isolation:** Each test independent
4. **Proper waits:** Use explicit waits, avoid fixed sleeps
5. **Data management:** Unique, isolated test data
6. **Environment control:** Dedicated, stable environments

## 16.6 Test Data Management

### Challenges

- Creating realistic test data
- Maintaining data consistency
- Cleaning up after tests
- Scaling for performance tests
- Handling sensitive data (PII)

### Best Practices

1. **Separate test data from code:** External files, databases
2. **Use data factories:** Programmatic data generation
3. **Version control test data:** Track changes
4. **Automate data setup/cleanup:** Scripts for consistency
5. **Anonymize production data:** Remove PII for testing
6. **Refresh data regularly:** Keep test data current

### Example — Test Data Strategy

```javascript
// data-factory.js
export function createUser(overrides = {}) {
  return {
    id: generateId(),
    name: `User ${generateId()}`,
    email: `user${generateId()}@test.com`,
    password: 'Test@123',
    ...overrides
  };
}

// Usage in test
const user = createUser({ name: 'Admin' });
```

## 16.7 Test Environment Management

### Challenges

- Environment drift (config differences)
- Data synchronization across environments
- Resource contention (multiple teams need environments)
- Third-party dependencies (test vs production)
- Cost of maintaining multiple environments

### Best Practices

1. **Infrastructure as Code:** Define environments in code
2. **Containerization:** Docker for consistent environments
3. **Configuration management:** Centralized config
4. **Automated setup/teardown:** Scripts for consistency
5. **Environment promotion:** Dev → QA → Staging → Production
6. **Monitoring:** Track environment health

## 16.8 Security and Privacy Considerations

### Test Data Security

- Never use real production data in test environments
- Anonymize/mask sensitive data (PII, financial)
- Use synthetic data where possible
- Secure test environments (access controls)
- Comply with regulations (GDPR, HIPAA)

### Test Script Security

- Don't hardcode credentials in test scripts
- Use secrets management (environment variables, vault)
- Rotate credentials regularly
- Review test scripts for security issues
- Don't test against production with destructive operations

### Privacy Compliance

- Understand data privacy regulations
- Ensure test data complies with privacy laws
- Get consent for using real user data (if necessary)
- Implement data retention policies
- Document data handling procedures

## 16.9 Common Beginner Mistakes

| Mistake | Why It's Bad | How to Avoid |
|---|---|---|
| **Testing without understanding requirements** | Miss critical scenarios | Read requirements thoroughly, ask questions |
| **Only positive testing** | Miss error handling bugs | Include negative, boundary, edge cases |
| **Poor bug reports** | Wastes developer time | Detailed repro steps, clear descriptions |
| **Not retesting fixes** | Bugs may still exist | Always verify fixes |
| **Ignoring non-functional testing** | Performance/security issues | Include NFR testing |
| **Not documenting tests** | Knowledge loss | Maintain test documentation |
| **Testing in wrong environment** | Invalid results | Verify environment matches production |
| **Assuming code is correct** | Miss obvious bugs | Always verify, don't assume |
| **Not prioritizing** | Wastes time on low-value tests | Risk-based prioritization |
| **Skipping edge cases** | Miss boundary bugs | Systematic boundary testing |

## 16.10 Common Mistakes by Experienced Testers

| Mistake | Why It Happens | How to Avoid |
|---|---|---|
| **Over-automation** | Automate everything | Automate high-value, repetitive tests only |
| **Ignoring exploratory testing** | Focus only on scripts | Balance scripted and exploratory |
| **Not updating test cases** | Requirements change | Regular test case reviews |
| **Flaky tests ignored** | "It usually passes" | Fix flakiness immediately |
| **Poor test data** | Reuse same data | Maintain realistic, isolated data |
| **Not measuring coverage** | No visibility | Track coverage metrics |
| **Tunnel vision** | Focus on one area | Rotate testing focus |
| **Not learning new tools** | Complacency | Stay updated with industry trends |
| **Poor communication** | Assume others know | Over-communicate, document |
| **Not mentoring** | Knowledge silo | Share knowledge, mentor juniors |

## 16.11 Module 16 — Exercises

1. Identify 3 common beginner mistakes you've made or observed. How would you fix them?
2. Write a checklist for reviewing test cases before execution.
3. Explain how you'd reduce flaky tests in your automation suite.
4. Design a test data management strategy for a banking application.
5. List 5 security considerations for test environments.

---
# MODULE 17: INTERVIEW PREPARATION

This module contains comprehensive interview questions organized by topic and difficulty level. Each answer includes a clear definition, detailed explanation, practical example, and real-world scenario where applicable.

## 17.1 BEGINNER-LEVEL QUESTIONS

### General Testing Concepts

**Q1: What is software testing?**
Software testing is the process of evaluating a software application to find defects, verify it meets requirements, and ensure it behaves correctly before release. It involves executing the software with various inputs and comparing actual results with expected results. Testing aims to build confidence in software quality, find bugs early when they're cheaper to fix, and ensure the software solves the user's actual problem. Testing is not just about finding bugs — it's about providing information that helps stakeholders make informed release decisions.

**Q2: Why is software testing necessary?**
Software testing is necessary because software is written by humans who make mistakes. Even experienced developers introduce bugs. Testing ensures software meets requirements, works correctly, is reliable, secure, and performs well. Without testing, software defects reach production causing financial losses, reputation damage, legal issues, and potentially harm to users. Testing also provides confidence to stakeholders that the software is ready for release and helps identify risks early when they're cheaper to address.

**Q3: What is the difference between verification and validation?**
Verification is "Are we building the product right?" — checking that software conforms to specifications through reviews, inspections, and testing against requirements. Validation is "Are we building the right product?" — checking that software satisfies user needs and solves the actual problem. Verification happens during development, validation happens after development. Example: Verification checks that a password field accepts 8-16 characters per spec; validation checks that users find this requirement reasonable and the overall login experience is good.

**Q4: What is the difference between error, defect, and failure?**
An error is a human mistake made by the developer. A defect (bug) is the flaw in the code resulting from the error. A failure is the observable incorrect behavior when the defect is executed. Example: Developer writes wrong logic (error) → code has inverted condition (defect) → user under 18 can vote (failure). A defect can exist without causing failure if the buggy code never executes.

**Q5: What is the difference between QA and QC?**
Quality Assurance (QA) focuses on process — preventing defects through process improvement, standards, and training. Quality Control (QC) focuses on product — finding defects through testing and inspection. QA is proactive (prevention), QC is reactive (detection). QA happens throughout the lifecycle, QC happens after the product exists. In small companies, the terms are often used interchangeably, but in mature organizations they represent distinct disciplines.

**Q6: What are the objectives of testing?**
The main objectives are: finding defects, verifying correctness against requirements, validating suitability for user needs, building confidence in software quality, providing information for release decisions, and preventing defects through early involvement. Testing also helps identify risks, improve processes, and ensure compliance with standards.

**Q7: What are the principles of testing?**
Key principles include: testing shows presence of defects not absence, exhaustive testing is impossible, early testing saves time and money, defects cluster together (Pareto principle), pesticide paradox (same tests stop finding bugs), testing is context-dependent, and absence-of-errors fallacy (bug-free software can still fail if it doesn't meet user needs).

**Q8: What is SDLC?**
Software Development Life Cycle is the structured process software goes through from idea to retirement. Phases include: requirement analysis, planning, design, development, testing, deployment, and maintenance. Different models exist (Waterfall, V-Model, Agile) but phases are similar. Testing is integrated throughout, not just a separate phase.

**Q9: What is STLC?**
Software Testing Life Cycle is the testing counterpart of SDLC. Phases: requirement analysis, test planning, test case development, test environment setup, test execution, defect reporting/retesting, and test closure. STLC runs inside SDLC, with testing activities happening throughout development.

**Q10: What is the difference between SDLC and STLC?**
SDLC covers building software (all phases from requirements to maintenance). STLC covers verifying software (testing-specific phases). SDLC produces working software; STLC produces test artifacts (plans, cases, reports). STLC runs inside SDLC. SDLC is owned by project managers/developers; STLC is owned by QA/testers.

### Testing Types

**Q11: What is functional testing?**
Functional testing verifies that software does what it should — testing features, business logic, and user requirements. It checks "what" the software does, not "how" it does it. Examples: unit testing, integration testing, system testing, UAT. Functional testing focuses on correctness of features against requirements.

**Q12: What is non-functional testing?**
Non-functional testing evaluates "how" the software performs — quality attributes beyond functionality. Examples: performance, security, usability, compatibility, reliability. It tests quality characteristics like speed, scalability, security, and user experience rather than specific features.

**Q13: What is unit testing?**
Unit testing tests the smallest testable piece of code (function, method, class) in isolation. It's typically done by developers, fast (milliseconds), and uses mocks for dependencies. Purpose: verify individual units work correctly before integration. Tools: JUnit, Jest, PyTest.

**Q14: What is integration testing?**
Integration testing verifies how individual units/modules work together. It catches defects that appear when components interact — API contracts, database queries, message passing. Levels: component integration, system integration. Can be incremental (preferred) or big-bang.

**Q15: What is system testing?**
System testing tests the complete, integrated software system against requirements. It's black-box testing — testers don't see code, only inputs and outputs. Scope: all features, user roles, integrations, environments. Happens after integration testing, before UAT.

**Q16: What is smoke testing?**
Smoke testing is a quick, shallow test to verify critical functions of a new build work. Think of it as "turning on the car to see if it starts." Purpose: decide if build is stable enough for further testing. Small number of test cases (~10-50), covers critical paths, executed quickly (~15-30 min). If smoke fails, build is rejected.

**Q17: What is sanity testing?**
Sanity testing is a narrow, focused test on specific functionality after a bug fix or small change. Verifies the fix works and didn't break the immediate area. Difference from smoke: smoke is broad (critical paths), sanity is narrow (specific fix). Smoke decides if build is testable; sanity verifies a fix is correct.

**Q18: What is regression testing?**
Regression testing re-tests previously tested functionality after changes to ensure existing functionality still works. Software is like a house of cards — changing one thing can break something else. Can be full regression (all tests) or partial (affected areas). Critical after every code change, release, or environment update.

**Q19: What is retesting?**
Retesting is re-testing a specific defect that was reported and supposedly fixed. Verifies the fix works. Difference from regression: retesting focuses on specific defect, regression covers all/affected functionality. Workflow: bug reported → developer fixes → tester retests exact scenario → pass/fail.

**Q20: What is UAT?**
User Acceptance Testing is the final testing phase where actual end-users verify software meets their needs and is ready for production. Performed by business users, not QA team. Tests "fitness for purpose" not "conformance to spec." Based on real business scenarios. Happens after system testing, before production release.

### Manual Testing

**Q21: What is manual testing?**
Manual testing is executing test cases by hand — a human tester interacts with software through UI, API, or interface, observes results, compares with expected. No automation tools execute tests. Still essential because not everything can be automated, automation requires investment, human intuition finds bugs scripts miss, and UAT is inherently manual.

**Q22: What is the manual testing workflow?**
Workflow: understand requirements → test planning → test scenario identification → test case writing → test environment setup → test execution → defect reporting → test closure. Each phase has specific activities and deliverables.

**Q23: How do you analyze requirements?**
Read requirement documents thoroughly, ask clarifying questions, identify ambiguities, understand business context, identify testable requirements. A requirement is testable if it's specific, measurable, unambiguous, and complete. Example: "Password must be 8-16 characters" is testable; "Password should be strong" is not.

**Q24: How do you write test cases?**
Test cases include: ID, title, module, priority, type, preconditions, test steps, test data, expected result, actual result, status. Best practices: one test case = one verification point, clear unambiguous steps, specific expected results, include negative cases, use real test data.

**Q25: What is positive vs negative testing?**
Positive testing verifies correct behavior with valid inputs (login with correct credentials). Negative testing verifies error handling with invalid inputs (login with wrong password). Both are essential — positive verifies features work, negative verifies system handles mistakes gracefully.

**Q26: What is boundary testing?**
Testing values at the edges of valid ranges — where bugs most commonly hide. Example: password must be 8-16 characters → test 7, 8, 9, 15, 16, 17 characters. Developers often make off-by-one errors; boundary testing catches these.

**Q27: What is test data?**
Specific values used to execute test cases. Types: valid data, invalid data, boundary data, special characters, large data, empty/null. Can be embedded in test cases or maintained separately. Strategies: manual creation, seed data, data factories, synthetic data, anonymized production data.

**Q28: What is a test environment?**
A configured setup that mimics production for testing. Includes application build, database, server/infrastructure, third-party services, network configuration, browser/device configs. Types: Dev, QA/Staging, UAT, Production.

### Bug Management

**Q29: What is a bug lifecycle?**
Bug lifecycle stages: New → Open → In Progress → Fixed → Retest → Closed. Alternative states: Reopened, Rejected, Deferred, Duplicate, Blocked. Each stage has specific criteria for moving to next stage.

**Q30: What is severity vs priority?**
Severity = how bad is the bug (technical impact): Critical, High, Medium, Low. Priority = how soon should it be fixed (business impact): P0, P1, P2, P3. Severity is about technical impact; priority is about business impact. Example: typo on homepage = Low severity, P3 priority; login fails for all = Critical severity, P0 priority.

**Q31: How do you write a good bug report?**
Good bug report includes: clear title, detailed reproduction steps, expected result, actual result, environment details, test data, screenshots/videos, severity/priority, linked requirement/test case. Enables developer to understand, reproduce, fix, and verify.

**Q32: What is bug reproduction?**
Documenting exact steps to reproduce a bug. Includes: every click/input, environment details, test data, timing, dependencies. Confirms bug is real, helps developer fix, enables verification. Good reproduction: "1. Login as testuser@example.com 2. Add product to cart 3. Apply discount code SAVE10 4. Observe total remains $50 instead of $45."

**Q33: What is a duplicate bug?**
Same bug reported multiple times. Marked as duplicate and linked to original. Prevention: search before reporting, use consistent bug titles, check existing bugs.

**Q34: What is a rejected bug?**
Bug report deemed invalid — not a bug, working as intended, or not reproducible. Rejected with justification. Common reasons: working as designed, cannot reproduce, not a bug, duplicate, out of scope.

**Q35: What is a deferred bug?**
Valid bug that won't be fixed in current release. Documented with reason, scheduled for future release. Reasons: low severity/priority, resource constraints, business decision, technical debt accepted.

### Test Documentation

**Q36: What is a test plan?**
Detailed document defining what will be tested, when, by whom, and how. Includes: scope, approach, resources, schedule, entry/exit criteria, risks, deliverables. Specific to project/release, derived from test strategy.

**Q37: What is a test case?**
Most detailed test artifact — step-by-step instructions for executing a specific test scenario. Includes: ID, title, module, priority, type, preconditions, test steps, test data, expected result, actual result, status.

**Q38: What is a test scenario?**
High-level description of "what to test" — more detailed than requirement, less detailed than test case. One-line or short paragraph describing functionality aspect. Example: "Verify user can login with valid credentials."

**Q39: What is RTM?**
Requirement Traceability Matrix — table mapping requirements to test cases to defects. Ensures every requirement is tested, every test case traces to requirement. Used for coverage verification, impact analysis, audit compliance, gap identification.

**Q40: What is a test summary report?**
Final report summarizing entire testing effort for a release. Includes: scope, results by module, defect summary, non-functional testing results, recommendations, sign-off. Provides quality assessment and release recommendation.

## 17.2 INTERMEDIATE-LEVEL QUESTIONS

### Test Design Techniques

**Q41: What is equivalence partitioning?**
Dividing input domain into partitions where all values in a partition are treated the same way. Test one representative value from each partition. Reduces thousands of inputs to handful of cases. Example: age field (18-60) → partitions: valid (18-60), invalid (<18), invalid (>60).

**Q42: What is boundary value analysis?**
Testing values at boundaries of input partitions — just below, at, just above boundary. Defects cluster at boundaries due to off-by-one errors. Example: password 8-16 chars → test 7, 8, 9, 15, 16, 17 chars.

**Q43: What is decision table testing?**
Table mapping combinations of conditions to expected actions. Used when logic has multiple interacting conditions. Example: loan approval with credit score, income, debt-to-income → table shows which action for each combination.

**Q44: What is state transition testing?**
Testing how software behaves as it transitions between states. For systems with defined states and transitions. Example: order status (Pending → Confirmed → Shipped → Delivered). Test valid transitions, invalid transitions, state-dependent behavior.

**Q45: What is use case testing?**
Testing based on use cases — actor-goal interactions. For each use case, test basic flow, alternative flows, exception flows. Example: "Place Order" use case → test happy path, saved address flow, payment failure flow.

**Q46: What is error guessing?**
Using experience and intuition to guess where bugs might be. Complements systematic techniques. Common scenarios: null inputs, very long inputs, special characters, concurrent access, race conditions, boundary values.

**Q47: What is pairwise testing?**
Testing all pairs of parameter values. Instead of all combinations (exponential), test every pair at least once. Example: browser (4) × OS (3) × resolution (3) = 36 combos → pairwise reduces to ~12-15 tests.

**Q48: What is cause-effect graphing?**
Mapping causes (inputs) to effects (outputs) using a graph, then converting to decision tables. For complex business logic with many interacting conditions.

**Q49: What is risk-based testing?**
Prioritizing testing based on risk — probability of failure × impact of failure. High-risk areas get more testing. Always used, especially when time is limited.

### Automation Testing

**Q50: What is automation testing?**
Using software tools to execute test cases automatically, compare results, generate reports without human intervention. Benefits: speed, accuracy, repeatability, coverage, regression efficiency. Not for exploratory, usability, one-time tests.

**Q51: What should be automated?**
Good candidates: regression tests, smoke tests, API tests, data-driven tests, cross-browser tests, performance tests, critical business logic. Poor candidates: exploratory testing, usability testing, one-time tests, rapidly changing features.

**Q52: What is the test automation pyramid?**
Model representing ideal test distribution: many unit tests (bottom), fewer integration tests (middle), fewest E2E tests (top). Unit tests are fast/cheap/reliable; E2E are slow/expensive/flaky. Anti-pattern: ice cream cone (too many E2E).

**Q53: What is Page Object Model?**
Design pattern where each web page is a class containing locators, actions, and data methods. Separates UI details from test logic. Benefits: reusability, maintainability, readability. Example: LoginPage class with emailInput, passwordInput, loginButton locators and login() method.

**Q54: What are locators?**
Ways to identify web elements for interaction. Types: ID (most stable), Name, Class, CSS Selector, XPath, Text, Role. Best practices: prefer ID > Name > CSS > XPath, avoid brittle locators, use data-testid attributes, centralize in page objects.

**Q55: What are wait strategies?**
Methods to handle asynchronous page loading. Types: implicit wait (global), explicit wait (specific condition), page load wait, custom wait. Best practices: prefer explicit waits, use meaningful conditions, set reasonable timeouts, avoid fixed sleeps.

**Q56: What are flaky tests?**
Tests that pass sometimes and fail other times without code changes. Causes: timing issues, race conditions, test data conflicts, environment issues, third-party dependencies, UI changes. Fix: proper waits, test isolation, unique data, stabilize environment, root cause analysis.

**Q57: What is data-driven testing?**
Running same test with multiple data sets. Separates test logic from test data. Benefits: more scenarios without more code, easy to add data, maintainable by non-technical people.

**Q58: What is keyword-driven testing?**
Tests defined using keywords that map to actions. Test cases written in table format with keywords like "LOGIN", "CLICK", "VERIFY". Tools: Robot Framework, Cucumber.

**Q59: What is a hybrid framework?**
Combines multiple framework types — typically POM + Data-Driven + Keyword-Driven. Provides flexibility and maintainability.

**Q60: What is parallel execution?**
Running multiple tests simultaneously to reduce execution time. Tools: Selenium Grid, Playwright (built-in), Cypress, cloud services. Benefits: faster execution, better resource utilization. Challenges: test interference, resource contention.

### API Testing

**Q61: What is an API?**
Application Programming Interface — rules allowing software applications to communicate. Like a waiter between customer and kitchen. Types: REST, SOAP, GraphQL, gRPC, WebSocket.

**Q62: What are HTTP methods?**
GET (retrieve), POST (create), PUT (replace full), PATCH (update partial), DELETE (delete), HEAD (headers only), OPTIONS (supported methods). Idempotent: GET, PUT, DELETE. Safe: GET, HEAD, OPTIONS.

**Q63: What are HTTP status codes?**
2xx Success (200 OK, 201 Created, 204 No Content), 3xx Redirection (301, 302, 304), 4xx Client Error (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests), 5xx Server Error (500, 502, 503, 504).

**Q64: What is authentication vs authorization?**
Authentication: who are you? (verifying identity). Authorization: what can you do? (verifying permissions). Methods: API Key, Basic Auth, Bearer Token, OAuth 2.0, JWT, Session.

**Q65: What is JWT?**
JSON Web Token — compact, URL-safe token format. Structure: header.payload.signature. Contains claims (user ID, roles, expiry). Testing: valid token → 200, expired → 401, invalid signature → 401, tampered → 401.

**Q66: What is schema validation?**
Verifying API response matches expected structure (fields, types, formats). Using JSON Schema. Ensures API contract is maintained.

**Q67: What is API chaining?**
Using response from one API call as input for another. Example: create user → get user ID → create order for that user → verify order.

**Q68: What is rate limiting?**
API providers limit requests per time period to prevent abuse. Testing: send requests until 429 response, verify Retry-After header.

### Database Testing

**Q69: What is database testing?**
Verifying data is correctly stored, retrieved, updated, deleted. Ensures data integrity, accuracy, consistency, reliability. Tests CRUD, constraints, relationships, transactions, performance.

**Q70: What is CRUD testing?**
Testing Create, Read, Update, Delete operations. For each: test valid data (accepted), invalid data (rejected), boundary values, NULL handling, constraints.

**Q71: What are database constraints?**
Rules enforcing data integrity: PRIMARY KEY (unique ID), UNIQUE (no duplicates), NOT NULL (required), FOREIGN KEY (referential integrity), CHECK (value constraints), DEFAULT (default values).

**Q72: What is referential integrity?**
Ensuring foreign keys reference valid records. Example: order can't reference non-existent user. ON DELETE actions: CASCADE (delete related), SET NULL, RESTRICT (prevent deletion).

**Q73: What are ACID properties?**
Atomicity (all or nothing), Consistency (data remains valid), Isolation (concurrent transactions don't interfere), Durability (committed changes persist). Critical for data integrity.

**Q74: What is data consistency?**
Ensuring data is consistent across tables, systems, replicas. Example: order total matches sum of order items. Test with queries comparing calculated vs stored values.

### Performance Testing

**Q75: What is performance testing?**
Testing to evaluate how system performs under expected and peak load. Measures speed, stability, scalability. Metrics: response time, throughput, concurrent users, resource utilization.

**Q76: What is load testing?**
Testing under expected load conditions — normal or peak usage. Verifies system meets SLA. Example: 1000 concurrent users, <2s response time.

**Q77: What is stress testing?**
Testing beyond expected capacity to find breaking point. Determines how system behaves under extreme load. Example: gradually increase from 1000 → 5000 → 10000 users until crash.

**Q78: What is spike testing?**
Testing with sudden, extreme load increases. Verifies system handles traffic surges. Example: 100 → 10000 users in 1 minute (viral content, flash sale).

**Q79: What is endurance testing?**
Testing under sustained load over long period (hours/days). Finds memory leaks, resource exhaustion, performance degradation. Example: 500 users for 24 hours, monitor memory.

**Q80: What is scalability testing?**
Testing how well system scales with increasing load by adding resources. Verifies horizontal/vertical scaling. Example: can system handle 10000 users with 2 more servers?

### Security Testing

**Q81: What is security testing?**
Testing to identify vulnerabilities, threats, risks. Ensures data confidentiality, integrity, availability. Protects against unauthorized access, data breaches, attacks.

**Q82: What is authentication testing?**
Testing login, passwords, MFA, session management. Test cases: weak passwords, brute force, session fixation, password reset security, MFA bypass.

**Q83: What is authorization testing?**
Testing access control, role-based permissions. Test cases: privilege escalation, IDOR, role-based access, function-level access.

**Q84: What is SQL injection?**
Malicious SQL code in input fields to manipulate database queries. Example: `' OR 1=1--` in login field bypasses authentication. Testing: enter malicious input, verify protection.

**Q85: What is XSS?**
Cross-Site Scripting — injecting malicious scripts into web pages. Example: `<script>alert('XSS')</script>` in comment field executes in other users' browsers. Testing: enter script, verify sanitization.

**Q86: What is OWASP Top 10?**
Standard checklist for web application security. Includes: Broken Access Control, Cryptographic Failures, Injection, Insecure Design, Security Misconfiguration, Vulnerable Components, Authentication Failures, Software/Data Integrity, Logging/Monitoring, SSRF.

### Agile and Scrum

**Q87: What is Agile?**
Methodology valuing individuals/interactions, working software, customer collaboration, responding to change. Iterative, incremental development with frequent feedback.

**Q88: What is Scrum?**
Most popular Agile framework. Organizes work into Sprints (2-week iterations). Roles: Product Owner, Scrum Master, Development Team. Ceremonies: Sprint Planning, Daily Standup, Sprint Review, Sprint Retrospective.

**Q89: What is a Sprint?**
Fixed time period (usually 2 weeks) for completing a set of work. Includes planning, execution, review, retrospective.

**Q90: What is a User Story?**
Feature description from user's perspective. Format: "As a [user], I want [feature], so that [benefit]." Example: "As a registered user, I want to reset my password via email, so that I can regain access if I forget it."

**Q91: What is Acceptance Criteria?**
Specific conditions that must be met for user story to be "done." Example: "User can click Forgot Password, enter email, receive reset link, set new password, login with new password."

**Q92: What is Definition of Done?**
Shared understanding of what "done" means. Applies to all work. Example: code reviewed, unit tests passing, integration tests passing, manual testing completed, acceptance criteria met, no open bugs, documentation updated, product owner approval.

**Q93: How does QA work in Agile?**
QA is embedded in development team, not separate phase. Involved from sprint planning (review stories, estimate, identify risks). Tests stories as they're developed. Reports bugs, retests fixes. Runs regression. Participates in ceremonies. Signs off on releases.

**Q94: What is a sprint planning meeting?**
Meeting at sprint start where team selects stories for sprint, estimates effort, plans work. QA reviews stories, asks questions, estimates testing effort, identifies risks.

**Q95: What is a daily standup?**
Daily 15-minute meeting where team members share: what they did yesterday, what they'll do today, blockers. QA reports testing progress, blockers.

**Q96: What is a sprint review?**
Meeting at sprint end where team demos completed work to stakeholders. QA presents testing results, discusses quality.

**Q97: What is a sprint retrospective?**
Meeting at sprint end where team discusses: what went well, what didn't, action items for improvement. QA discusses testing process improvements.

## 17.3 ADVANCED-LEVEL QUESTIONS

### Advanced Testing Concepts

**Q98: What is the test pyramid?**
Model representing ideal test distribution: many unit tests (bottom), fewer integration tests (middle), fewest E2E tests (top). Unit tests are fast/cheap/reliable; E2E are slow/expensive/flaky. Anti-pattern: ice cream cone.

**Q99: What is the testing trophy?**
Modern alternative to pyramid for frontend apps. Emphasizes integration tests over unit tests. Includes static tests at base. Proposed by Kent C. Dodds.

**Q100: What is shift-left testing?**
Moving testing activities earlier in SDLC. Prevents defects rather than detecting them. Examples: testers review requirements, design reviews, unit testing during development, CI/CD automated tests, static analysis in IDE.

**Q101: What is shift-right testing?**
Testing in production or production-like environments. Examples: synthetic monitoring, A/B testing, canary releases, chaos engineering, user feedback.

**Q102: What is continuous testing?**
Testing that happens continuously throughout development pipeline — on every commit, build, deployment. Integrated with CI/CD. Immediate feedback, early defect detection, faster releases.

**Q103: What is risk-based testing?**
Prioritizing testing based on risk = probability of failure × impact of failure. High-risk areas get more testing. Always used, especially when time is limited.

**Q104: What is code coverage?**
Metric measuring how much code is executed by tests. Types: statement, branch, function, line, path coverage. Limitation: 100% coverage ≠ bug-free.

**Q105: What is mutation testing?**
Testing quality of tests by introducing small changes (mutations) to code and checking if tests catch them. Measures test effectiveness, not just coverage. Tools: Stryker, PIT, mutmut.

**Q106: What is mocking vs stubbing?**
Mocking: creating fake objects that simulate real objects' behavior. Stubbing: providing canned responses for method calls. Both used to isolate unit under test, avoid external dependencies, control test environment.

**Q107: What are test doubles?**
Generic term for objects standing in for real objects during testing. Types: Dummy (passed but not used), Fake (simplified working implementation), Stub (canned responses), Spy (records calls), Mock (verifies interactions).

**Q108: What is contract testing?**
Testing that API contracts (request/response formats) are maintained between services. Critical for microservices. Tools: Pact, Spring Cloud Contract.

**Q109: What is component testing?**
Testing individual UI components in isolation. Faster than E2E, more realistic than unit tests. Tools: React Testing Library, Vue Test Utils, Angular Testing.

**Q110: What is test isolation?**
Each test runs independently — no test depends on another's state. Enables parallel execution, easier debugging, more reliable tests. Achieved through cleanup, unique data, mocks, no shared state.

### Framework and Architecture

**Q111: What is a test automation framework?**
Structured set of guidelines, tools, practices for organizing and executing automated tests. Provides reusable components, consistent structure, maintainability. Types: Linear, Modular, Data-driven, Keyword-driven, Hybrid, POM.

**Q112: What are the components of a framework?**
Test scripts, page objects, test data, utilities, configuration, reporting, CI/CD integration.

**Q113: What is the automation testing lifecycle?**
Phases: feasibility analysis → test planning → tool selection → framework design → test script development → test execution → reporting → maintenance.

**Q114: How do you handle test maintenance?**
Regular review, refactoring, documentation, version control, deprecation of obsolete tests, metrics tracking. Update scripts for UI changes, fix flaky tests, update dependencies.

**Q115: What is the difference between Selenium, Playwright, and Cypress?**
Selenium: industry standard, multiple browsers/languages, requires manual waits. Playwright: modern, auto-waiting, cross-browser, parallel execution, better debugging. Cypress: JavaScript-based, runs in browser, excellent debugging, limited multi-tab, good for small suites.

**Q116: When would you choose Selenium over Playwright?**
Legacy projects, need multi-browser support, team has Java/Python skills, large existing test suite, need IE support.

**Q117: When would you choose Playwright over Selenium?**
New projects, need reliable fast tests, team comfortable with JavaScript/Python, modern web apps, need auto-waiting and parallel execution.

**Q118: When would you choose Cypress over Playwright?**
Frontend-heavy apps, developer-centric testing, small-medium test suites, need excellent debugging, component testing.

### Advanced API Testing

**Q119: What is API chaining?**
Using response from one API call as input for another. Example: create user → get ID → create order → verify.

**Q120: What is schema validation?**
Verifying API response matches expected structure (fields, types, formats) using JSON Schema.

**Q121: What is rate limiting?**
API providers limit requests per time period. Testing: send requests until 429, verify Retry-After header.

**Q122: What are common API vulnerabilities?**
Broken Authentication, Broken Access Control (IDOR), Injection, Security Misconfiguration, Sensitive Data Exposure, Rate Limiting, Mass Assignment.

**Q123: What is IDOR?**
Insecure Direct Object Reference — accessing other users' data by changing ID in request. Example: /api/users/123 vs /api/users/456.

**Q124: What is mass assignment?**
API accepts extra fields in request that shouldn't be settable. Example: {"name": "John", "isAdmin": true} — if API accepts isAdmin, vulnerability.

### Advanced Database Testing

**Q125: What is ACID compliance?**
Atomicity (all or nothing), Consistency (data valid), Isolation (no interference), Durability (persists). Critical for data integrity.

**Q126: What is referential integrity?**
Ensuring foreign keys reference valid records. ON DELETE actions: CASCADE, SET NULL, RESTRICT.

**Q127: How do you test database performance?**
Query performance (EXPLAIN, execution time), concurrent access, large datasets, indexing, connection pooling. Tools: EXPLAIN, pg_stat_statements, JMeter.

**Q128: What is data consistency testing?**
Ensuring data is consistent across tables/systems. Example: order total matches sum of items. Test with queries comparing calculated vs stored values.

### Advanced Performance Testing

**Q129: What is a bottleneck?**
Component limiting overall system performance. Common: database, application code, network, third-party APIs, server resources.

**Q130: How do you identify bottlenecks?**
Monitoring (CPU, memory, disk, network), profiling, database analysis (slow queries, EXPLAIN), APM tools (New Relic, Datadog).

**Q131: What is a memory leak?**
Memory allocated but never released, causing memory to grow until crash. Detect: monitor memory over time, heap dumps, endurance testing.

**Q132: What is the difference between load and stress testing?**
Load testing: expected load conditions, verify SLA. Stress testing: beyond capacity, find breaking point, test recovery.

### Advanced Security Testing

**Q133: What is OWASP Top 10?**
Standard checklist: Broken Access Control, Cryptographic Failures, Injection, Insecure Design, Security Misconfiguration, Vulnerable Components, Authentication Failures, Software/Data Integrity, Logging/Monitoring, SSRF.

**Q134: What is SQL injection?**
Malicious SQL in input to manipulate queries. Example: `' OR 1=1--` bypasses auth. Prevention: parameterized queries, input validation.

**Q135: What is XSS?**
Cross-Site Scripting — injecting malicious scripts. Example: `<script>alert('XSS')</script>` in comment. Prevention: output encoding, input validation, CSP.

**Q136: What is CSRF?**
Cross-Site Request Forgery — tricking user into performing unwanted action. Prevention: CSRF tokens, SameSite cookies.

**Q137: What is broken access control?**
Unauthorized access to resources. Examples: IDOR, privilege escalation, missing authorization checks.

### QA vs SDET

**Q138: What is the difference between QA Engineer and SDET?**
QA Engineer: focuses on quality of process and product, testing activities, test planning, defect management. SDET: builds testing infrastructure, develops frameworks/tools, treats testing as software engineering. SDET has heavier coding focus.

**Q139: When would you choose QA vs SDET?**
QA: traditional testing roles, manual testing focus, process improvement, smaller teams. SDET: need to build test infrastructure, large-scale automation, CI/CD integration, treat testing as engineering.

**Q140: What skills does an SDET need?**
Programming (Java/Python/JavaScript), test frameworks, CI/CD, API testing, database knowledge, cloud platforms, Docker, infrastructure as code, debugging, system design.

### Scenario-Based Questions

**Q141: A bug is reported but you cannot reproduce it. What do you do?**
Verify environment matches, check test data, review steps carefully, ask for more details, try different browsers/devices, check logs, escalate if needed. Document attempts, mark as "Cannot Reproduce" if truly impossible.

**Q142: A developer says a bug is "working as intended." How do you respond?**
Review requirement/specification, check if behavior matches documented spec, if spec is unclear escalate to product owner, if spec confirms bug, provide evidence to developer. Never accept "working as intended" without verification.

**Q143: You have limited time for testing. How do you prioritize?**
Risk-based prioritization: identify high-risk/high-impact areas, test critical paths first, focus on new/changed features, skip low-risk areas, communicate trade-offs to stakeholders.

**Q144: How do you handle a production bug?**
Assess severity, reproduce if possible, create hotfix, test fix thoroughly, deploy urgently, monitor closely, conduct post-mortem, implement prevention measures.

**Q145: How do you test a feature with unclear requirements?**
Ask clarifying questions, document assumptions, test based on best understanding, flag ambiguities to product owner, be prepared to adjust as requirements clarify.

**Q146: How do you ensure test coverage?**
RTM (Requirement Traceability Matrix), coverage metrics, review test cases against requirements, identify gaps, risk-based coverage, regular coverage reviews.

**Q147: How do you handle flaky automated tests?**
Root cause analysis, fix timing issues, isolate test data, stabilize environment, refactor tests, add proper waits, avoid retries as first solution.

**Q148: How do you test a third-party integration?**
Test with test/sandbox environment, verify API contracts, test error handling, mock third-party for unit tests, monitor integration in production.

**Q149: How do you test a microservices architecture?**
Contract testing, service-level testing, integration testing, end-to-end testing, chaos engineering, monitoring, distributed tracing.

**Q150: How do you measure test effectiveness?**
Defect detection rate, escaped defects, test coverage, defect density, test execution time, automation coverage, mean time to detect, customer-reported defects.

## 17.4 PRACTICE EXERCISES FOR CORE QUESTIONS (Q1–Q150)

1. Select 10 beginner-level questions (Q1–Q40) and answer them aloud without looking at the guide.
2. Write detailed answers for 5 questions you answered weakly — include a practical example for each.
3. Pick one question from each topic (functional, non-functional, manual, bug management, automation, API, database, performance, security, Agile) and prepare a 2-minute spoken answer.
4. Role-play an interview: ask yourself questions and evaluate whether your answer includes definition, explanation, example, and real-world scenario.
5. Identify the 10 questions you find hardest and create flashcards for them.

## 17.5 MANUAL TESTING QUESTIONS (Deep Dive)

**Q151: Explain the complete manual testing process from requirements to closure.**
Manual testing begins with requirement analysis — reading SRS/user stories, asking clarifying questions, identifying testable requirements. Then test planning defines scope, approach, resources, schedule, entry/exit criteria. Test scenario identification breaks requirements into high-level "what to test" items. Test case development converts scenarios into detailed step-by-step instructions with test data and expected results. Test environment setup configures the testing environment to match production. Test execution runs test cases, records actual results, compares with expected, logs defects. Defect reporting creates detailed bug reports. Retesting verifies fixes. Test closure generates summary reports, verifies all tests executed, archives artifacts, conducts lessons learned.

**Q152: How do you identify test scenarios from requirements?**
Techniques: requirement-based (derive directly from requirements), use case based (actor-goal flows), business process based (real workflows), risk-based (high-risk areas), experience-based (past bugs, domain knowledge). For each requirement, ask: what are the inputs, outputs, edge cases, error conditions, dependencies? Break into scenarios like "valid input," "invalid input," "boundary values," "error handling."

**Q153: What makes a good test case?**
A good test case has: unique ID, clear descriptive title, specific module, appropriate priority, defined type (positive/negative/boundary), clear preconditions, numbered unambiguous steps, specific test data, precise expected result, space for actual result and status. It should be executable by anyone, independent, maintainable, and traceable to requirements.

**Q154: How do you handle unclear or ambiguous requirements?**
Ask clarifying questions to product owner/BA, document assumptions, flag ambiguities formally, test based on best understanding, be prepared to adjust. Never assume — if requirement says "user-friendly," ask what that means specifically. Ambiguity leads to bugs; clarification prevents them.

**Q155: What is the difference between test scenario and test case?**
Test scenario is high-level "what to test" — one line or short paragraph. Test case is detailed "how to test" — step-by-step instructions with test data and expected results. Example: Scenario = "Verify login with valid credentials"; Test Case = detailed steps to enter credentials and verify dashboard.

**Q156: How do you prioritize test cases?**
Based on: business impact (payment > wishlist), risk (new complex features > stable), frequency of use (login > rare feature), complexity (multi-step > simple), regulatory requirements, historical bugs. Use risk matrix: probability × impact. P0/P1 first, P2/P3 later.

**Q157: What is exploratory testing and when do you use it?**
Simultaneous learning, test design, and execution. Tester explores freely using knowledge and intuition. Use when: requirements unclear, early testing, looking for edge cases, complementing scripted tests. Requires experienced testers. Session-based (SBT) with time-boxed charters.

**Q158: What is the difference between ad-hoc and exploratory testing?**
Ad-hoc: completely informal, no planning, no documentation, quick bug finding. Exploratory: semi-structured, charter-based, session notes, deeper investigation. Ad-hoc is random; exploratory is systematic exploration.

**Q159: How do you test a feature you know nothing about?**
Learn the feature first — read documentation, explore UI, understand user flows. Ask questions to team. Start with basic happy path, then edge cases. Use exploratory testing to learn. Pair with experienced tester. Document learnings.

**Q160: What is smoke testing vs sanity testing? Give examples.**
Smoke: broad, critical paths, new build validation, ~10-50 tests, decides if build is testable. Example: homepage loads, login works, search works. Sanity: narrow, specific fix verification, after bug fix, ~5-20 tests. Example: verify discount code now applies correctly.

**Q161: How do you decide what to include in regression testing?**
Based on: changed code areas, affected modules, critical business paths, past defects, risk assessment, time constraints. Full regression for major releases; partial for minor changes. Automated regression for frequent execution.

**Q162: What is UAT and who performs it?**
User Acceptance Testing — final phase where actual end-users verify software meets needs. Performed by business users, product owners, client reps — NOT QA team. Tests fitness for purpose. Based on real business scenarios. Before production release.

**Q163: What is alpha vs beta testing?**
Alpha: internal testing by organization's staff before external release. Beta: limited release to external users for feedback before full launch. Alpha finds critical bugs internally; beta validates in real-world conditions.

**Q164: How do you create test data for manual testing?**
Manual creation, seed data scripts, data factories, synthetic data generation, anonymized production data. Consider: valid data, invalid data, boundary data, special characters, large data, empty/null. Maintain test data repository.

**Q165: What is a test environment and why does it matter?**
Configured setup mimicking production: application build, database, server, third-party services, network, browsers/devices. Matters because testing in wrong environment gives invalid results. Types: Dev, QA/Staging, UAT, Production.

**Q166: How do you handle test environment issues?**
Document environment details in bug reports, verify environment matches production, escalate environment issues, use dedicated test environments, implement environment monitoring, have backup environments.

**Q167: What is test estimation and how do you do it?**
Estimating testing effort. Techniques: expert judgment, three-point estimation (O+4M+P)/6, function point analysis, use case points, historical data. Consider: scope, complexity, risks, resources, dependencies.

**Q168: What is the difference between severity and priority? Give examples.**
Severity = technical impact (Critical/High/Medium/Low). Priority = business impact (P0/P1/P2/P3). Example: typo on homepage = Low severity, P3 priority. Login fails for all = Critical severity, P0 priority. Security vulnerability requiring admin = High severity, P2 priority.

**Q169: How do you write a good bug report?**
Include: clear title (what + where), detailed reproduction steps, expected result, actual result, environment (OS, browser, version), test data, screenshots/videos, severity/priority, linked requirement. Enables developer to reproduce, fix, verify.

**Q170: What do you do when a bug cannot be reproduced?**
Verify environment, check test data, review steps, try different browsers/devices, check logs, ask for more details, document attempts. If truly impossible, mark "Cannot Reproduce" with justification. Never close without thorough investigation.

**Q171: What is retesting vs regression testing?**
Retesting: re-test specific fixed defect. Regression: re-test all/affected functionality after changes. Retesting verifies fix; regression verifies no new bugs.

**Q172: How do you handle a production bug?**
Assess severity, reproduce if possible, create hotfix, test thoroughly, deploy urgently, monitor closely, post-mortem, implement prevention.

**Q173: What is test closure and what does it include?**
Final testing phase: verify all tests executed, all defects resolved/deferred, generate test summary report, archive artifacts, lessons learned, metrics review, recommendations for future.

**Q174: How do you ensure requirement coverage?**
RTM (Requirement Traceability Matrix), review test cases against requirements, identify gaps, coverage metrics, risk-based coverage, regular reviews.

**Q175: What is the difference between a defect and a failure?**
Defect is flaw in code/documents. Failure is observable incorrect behavior when defect executes. Defect can exist without failure (dead code); failure can occur without defect (hardware issue).

## 17.6 AUTOMATION TESTING QUESTIONS (Deep Dive)

**Q176: When should you automate vs not automate?**
Automate: regression tests, smoke tests, API tests, data-driven tests, cross-browser tests, performance tests, critical business logic, repetitive stable features. Don't automate: exploratory testing, usability testing, one-time tests, rapidly changing features, tests requiring human judgment.

**Q177: What is the automation testing lifecycle?**
Feasibility analysis → test planning → tool selection → framework design → test script development → test execution → reporting → maintenance. Each phase has specific activities and deliverables.

**Q178: What is a test automation framework?**
Structured guidelines, tools, practices for organizing/executing automated tests. Types: Linear, Modular, Data-driven, Keyword-driven, Hybrid, POM. Provides reusability, consistency, maintainability.

**Q179: What is Page Object Model and why is it used?**
Design pattern: each web page = class with locators, actions, data methods. Separates UI from test logic. Benefits: reusability, maintainability (UI changes update only page objects), readability.

**Q180: What are locators and which is most reliable?**
Ways to identify web elements. Types: ID (most stable), Name, Class, CSS, XPath, Text, Role. Prefer ID > Name > CSS > XPath. Avoid brittle locators (absolute XPath, dynamic IDs). Use data-testid attributes.

**Q181: What are wait strategies and why are they important?**
Methods for asynchronous page loading: implicit wait (global), explicit wait (specific condition), page load wait, custom wait. Important because without proper waits, tests fail intermittently (flaky). Prefer explicit waits, avoid fixed sleeps.

**Q182: What causes flaky tests and how do you fix them?**
Causes: timing issues, race conditions, test data conflicts, environment issues, third-party dependencies, UI changes. Fix: proper waits, test isolation, unique data, stabilize environment, refactor tests, root cause analysis. Don't just retry — find why.

**Q183: What is data-driven testing?**
Running same test with multiple data sets. Separates test logic from test data. Benefits: more scenarios without more code, easy to add data, maintainable by non-technical people. Example: login test with 10 different credential sets.

**Q184: What is keyword-driven testing?**
Tests defined using keywords mapping to actions. Test cases in table format: LOGIN, CLICK, VERIFY. Tools: Robot Framework, Cucumber. Non-technical people can write test cases.

**Q185: What is a hybrid framework?**
Combines multiple types: POM + Data-driven + Keyword-driven. Provides flexibility, maintainability, reusability.

**Q186: What is parallel execution and why is it important?**
Running multiple tests simultaneously. Reduces execution time (100 tests × 10s = 1000s → ÷10 parallel = 100s). Tools: Selenium Grid, Playwright, Cypress, cloud services. Challenges: test interference, resource contention.

**Q187: What is test reporting and what should it include?**
Reporting test results: pass/fail/skip counts, execution time, failed test details, screenshots/videos, coverage metrics, trends. Tools: Allure, Extent Reports, HTML Reporter, JUnit XML.

**Q188: How do you maintain automated tests?**
Regular review, refactoring for readability, documentation, version control, deprecation of obsolete tests, metrics tracking (flaky rate, maintenance effort), update for UI changes, fix flaky tests promptly.

**Q189: What is the difference between Selenium, Playwright, and Cypress?**
Selenium: industry standard, multiple browsers/languages, manual waits, large community. Playwright: modern, auto-waiting, cross-browser, parallel built-in, better debugging, faster. Cypress: JavaScript-based, runs in browser, excellent debugging, limited multi-tab, good for small suites.

**Q190: When would you choose Selenium over Playwright?**
Legacy projects, need multi-browser support, team has Java/Python skills, large existing test suite, need IE support, established Selenium expertise.

**Q191: When would you choose Playwright over Selenium?**
New projects, need reliable fast tests, team comfortable with JavaScript/Python, modern web apps, need auto-waiting, parallel execution, better debugging.

**Q192: When would you choose Cypress over Playwright?**
Frontend-heavy apps, developer-centric testing, small-medium test suites, need excellent debugging, component testing, simpler API.

**Q193: What is the test automation pyramid?**
Ideal distribution: many unit tests (bottom, fast/cheap/reliable), fewer integration tests (middle), fewest E2E tests (top, slow/expensive/flaky). Anti-pattern: ice cream cone.

**Q194: What is the testing trophy?**
Modern alternative for frontend: emphasizes integration tests over unit tests. Includes static tests at base. For React/Vue/Angular apps.

**Q195: How do you handle test data in automation?**
External data files (JSON/CSV/Excel), data factories, database seeding, environment variables, secrets management. Separate test logic from test data. Unique data per test for isolation.

**Q196: What is assertion and what types exist?**
Verification that actual matches expected. Types: equality, boolean, null/not null, contains, visibility, text. Hard assertions stop on first failure; soft assertions collect all failures.

**Q197: How do you debug automated tests?**
Screenshots on failure, videos, logs, breakpoints, trace viewer (Playwright), time travel (Cypress), browser dev tools, IDE debugger, console logs.

**Q198: What is CI/CD integration for tests?**
Automated tests run on every commit/PR in pipeline. GitHub Actions, Jenkins, GitLab CI. Provides immediate feedback, early defect detection, quality gates.

**Q199: How do you measure automation success?**
Execution time reduction, defect detection rate, coverage increase, maintenance effort, flaky test rate, ROI (time saved vs setup cost).

**Q200: What are common automation mistakes?**
Over-automation (automate everything), poor test design (not maintainable), ignoring flaky tests, not version controlling scripts, not documenting tests, not handling test data properly, not integrating with CI/CD.

## 17.7 API TESTING QUESTIONS (Deep Dive)

**Q201: What is an API and why is API testing important?**
API = rules for software communication. Important because APIs are backbone of modern apps, UI testing doesn't cover all scenarios, API bugs affect all clients, APIs testable faster/more thoroughly, highly automatable.

**Q202: What are HTTP methods and their purposes?**
GET (retrieve, idempotent, safe), POST (create, not idempotent), PUT (replace full, idempotent), PATCH (update partial), DELETE (delete, idempotent), HEAD (headers only), OPTIONS (supported methods).

**Q203: What are HTTP status codes and their meanings?**
2xx Success (200 OK, 201 Created, 204 No Content), 3xx Redirect (301, 302), 4xx Client Error (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests), 5xx Server Error (500, 502, 503, 504).

**Q204: What is the difference between authentication and authorization?**
Authentication: who are you? (identity verification). Authorization: what can you do? (permission verification). Methods: API Key, Basic Auth, Bearer Token, OAuth 2.0, JWT, Session.

**Q205: What is JWT and how do you test it?**
JSON Web Token: header.payload.signature. Contains claims (user ID, roles, expiry). Test: valid token → 200, expired → 401, invalid signature → 401, tampered → 401, missing → 401.

**Q206: What is schema validation?**
Verifying API response matches expected structure (fields, types, formats) using JSON Schema. Ensures API contract maintained.

**Q207: What is API chaining?**
Using response from one API call as input for another. Example: create user → get ID → create order → verify order.

**Q208: What is rate limiting and how do you test it?**
API providers limit requests per time period. Test: send requests until 429 response, verify Retry-After header, verify rate limit resets.

**Q209: What are common API vulnerabilities?**
Broken Authentication, Broken Access Control (IDOR), Injection, Security Misconfiguration, Sensitive Data Exposure, Rate Limiting, Mass Assignment.

**Q210: What is IDOR and how do you test it?**
Insecure Direct Object Reference — accessing other users' data by changing ID. Test: User A accesses /api/users/123, try /api/users/456 (User B's data) → should be 403.

**Q211: What is mass assignment?**
API accepts extra fields in request that shouldn't be settable. Test: POST {"name": "John", "isAdmin": true} → if API accepts isAdmin, vulnerability.

**Q212: How do you test API error handling?**
Invalid inputs (wrong types, missing fields, malformed JSON), boundary values, null values, special characters, SQL injection attempts, verify appropriate error codes and messages.

**Q213: What is API documentation and why is it important?**
Documentation describing API endpoints, parameters, responses, authentication. Tools: Swagger/OpenAPI, Postman collections. Important for understanding API contract, generating test cases, validating responses.

**Q214: How do you test API performance?**
Load testing (k6, JMeter), stress testing, spike testing, measure response time, throughput, error rate, concurrent users.

**Q215: What is the difference between REST and SOAP?**
REST: lightweight, HTTP-based, JSON/XML, stateless, flexible. SOAP: XML-based, strict, stateful, enterprise. REST more popular for modern APIs.

**Q216: What is GraphQL and how is it different from REST?**
GraphQL: query language, client specifies exact data needed, single endpoint, strongly typed. REST: multiple endpoints, server determines response structure.

**Q217: How do you handle API authentication in tests?**
Store tokens in environment variables, use auth headers, handle token refresh, test expired tokens, test unauthorized access.

**Q218: What is API versioning and why does it matter?**
API versioning manages changes without breaking clients. Methods: URL path (/v1/, /v2/), query parameter, header, content negotiation. Testing: verify old versions still work, new versions function correctly.

**Q219: How do you test API pagination?**
Test page parameters (page, limit, offset), verify correct subset returned, test edge cases (first page, last page, empty page), test sorting with pagination.

**Q220: What is API contract testing?**
Testing that API contracts (request/response formats) are maintained between services. Critical for microservices. Tools: Pact, Spring Cloud Contract.

## 17.8 DATABASE TESTING QUESTIONS (Deep Dive)

**Q221: What is database testing and why is it important?**
Verifying data correctly stored, retrieved, updated, deleted. Ensures data integrity, accuracy, consistency, reliability. Critical because data is most valuable asset, UI testing doesn't verify database, data bugs have legal/financial consequences.

**Q222: What is CRUD testing?**
Testing Create, Read, Update, Delete operations. For each: valid data (accepted), invalid data (rejected), boundary values, NULL handling, constraints.

**Q223: What are database constraints and why are they important?**
Rules enforcing data integrity: PRIMARY KEY (unique ID), UNIQUE (no duplicates), NOT NULL (required), FOREIGN KEY (referential integrity), CHECK (value constraints), DEFAULT (default values). Prevent invalid data.

**Q224: What is referential integrity?**
Ensuring foreign keys reference valid records. ON DELETE actions: CASCADE (delete related), SET NULL, RESTRICT (prevent deletion). Test each action.

**Q225: What are ACID properties?**
Atomicity (all or nothing), Consistency (data valid), Isolation (no interference), Durability (persists). Critical for data integrity, especially transactions.

**Q226: How do you test transactions?**
Test atomicity (all or nothing), consistency (constraints maintained), isolation (concurrent transactions don't interfere), durability (committed changes persist). Use BEGIN/COMMIT/ROLLBACK.

**Q227: What is data consistency and how do you test it?**
Ensuring data consistent across tables/systems. Example: order total matches sum of items. Test with queries comparing calculated vs stored values.

**Q228: What is the difference between SQL and NoSQL databases?**
SQL: relational, tables/rows, fixed schema, ACID, vertical scaling. NoSQL: non-relational, documents/collections, flexible schema, BASE, horizontal scaling. Examples: PostgreSQL/MySQL vs MongoDB/Cassandra.

**Q229: How do you test MongoDB?**
Test CRUD operations, schema validation, index performance, document size limits, sharding/replication, data consistency. Use MongoDB queries and aggregation.

**Q230: How do you test PostgreSQL?**
Test constraints, JSON/JSONB, full-text search, transactions, views, triggers, functions. Use PostgreSQL-specific features.

**Q231: What is database performance testing?**
Testing query performance, concurrent access, large datasets, indexing, connection pooling. Tools: EXPLAIN, performance schema, pg_stat_statements, JMeter.

**Q232: How do you optimize slow queries?**
Analyze with EXPLAIN, add indexes, rewrite queries, optimize joins, use query hints, partition tables, cache results.

**Q233: What is database normalization and why does it matter?**
Organizing data to reduce redundancy, improve integrity. Normal forms: 1NF (atomic), 2NF (no partial dependency), 3NF (no transitive dependency). Testing: verify no anomalies (insert/update/delete).

**Q234: What is a stored procedure and how do you test it?**
Predefined SQL code in database. Test: input parameters, output results, error handling, edge cases, performance, security (SQL injection).

**Q235: How do you test database migrations?**
Test schema changes, data transformations, rollback capability, data integrity after migration, performance impact.

**Q236: What is database replication and how do you test it?**
Copying data across multiple servers. Test: data consistency, failover, lag, conflict resolution.

**Q237: How do you test database backup and recovery?**
Test backup creation, restoration, data integrity after restore, recovery time, point-in-time recovery.

**Q238: What is database sharding and how do you test it?**
Horizontal partitioning across servers. Test: data distribution, query routing, cross-shard queries, consistency.

**Q239: How do you test data privacy in databases?**
Test encryption at rest, encryption in transit, access controls, data masking, anonymization, audit logging, compliance (GDPR, HIPAA).

**Q240: What is the difference between a view and a materialized view?**
View: virtual table, computed on query. Materialized view: stored result, refreshed periodically. Testing: verify data accuracy, refresh mechanism, performance.

## 17.9 PERFORMANCE TESTING QUESTIONS (Deep Dive)

**Q241: What is performance testing and why is it important?**
Testing to evaluate how system performs under load. Important because poor performance drives users away, affects revenue, can cause outages, impacts user experience.

**Q242: What are key performance metrics?**
Response time, throughput, latency, concurrent users, CPU/memory/disk utilization, error rate, availability.

**Q243: What is the difference between load and stress testing?**
Load: expected load, verify SLA. Stress: beyond capacity, find breaking point, test recovery.

**Q244: What is spike testing?**
Sudden extreme load increases. Verifies system handles traffic surges (viral content, flash sales).

**Q245: What is endurance testing?**
Sustained load over long period. Finds memory leaks, resource exhaustion, performance degradation.

**Q246: What is scalability testing?**
How well system scales with load by adding resources. Horizontal (more servers) vs vertical (bigger server).

**Q247: What is a bottleneck and how do you identify it?**
Component limiting performance. Identify: monitoring (CPU, memory, disk, network), profiling, database analysis (slow queries), APM tools.

**Q248: What is a memory leak and how do you detect it?**
Memory allocated but never released. Detect: monitor memory over time, heap dumps, endurance testing. Look for steadily increasing memory.

**Q249: How do you test database performance?**
Query performance (EXPLAIN, execution time), concurrent access, large datasets, indexing, connection pooling.

**Q250: What tools do you use for performance testing?**
JMeter (open-source, comprehensive), k6 (modern, JavaScript-based), Gatling (Scala-based), LoadRunner (commercial), Locust (Python-based).

**Q251: What is APM and why is it important?**
Application Performance Monitoring — tools like New Relic, Datadog that monitor application performance in production. Identify bottlenecks, track metrics, alert on issues.

**Q252: How do you set performance requirements?**
Response time (< 2s), throughput (1000 req/s), concurrent users (5000), error rate (< 1%), availability (99.9%). Based on business needs, user expectations, industry standards.

**Q253: What is the difference between latency and response time?**
Latency: network delay (time for data to travel). Response time: total time to respond (includes processing + latency).

**Q254: How do you test performance under different network conditions?**
Simulate slow networks (3G, 4G), high latency, packet loss, offline scenarios. Tools: Chrome DevTools, network throttling, proxy tools.

**Q255: What is CDN and how does it affect performance?**
Content Delivery Network — distributes content geographically. Reduces latency, improves load times, handles traffic spikes.

**Q256: How do you optimize performance?**
Caching, database indexing, query optimization, code optimization, CDN, compression, load balancing, scaling resources.

**Q257: What is load balancing and how do you test it?**
Distributing traffic across multiple servers. Test: distribution algorithm, failover, session persistence, health checks.

**Q258: What is the difference between horizontal and vertical scaling?**
Horizontal: add more servers (scale out). Vertical: bigger server (scale up). Horizontal more flexible, vertical simpler.

**Q259: How do you test performance of a microservices architecture?**
Service-level testing, end-to-end testing, distributed tracing, chaos engineering, monitoring, contract testing.

**Q260: What is chaos engineering?**
Intentionally breaking things to test resilience. Example: kill a server, simulate network failure, test recovery.

**Q261: How do you measure performance regression?**
Baseline performance metrics, compare after changes, track trends, set performance budgets, alert on degradation.

**Q262: What is the difference between performance and scalability testing?**
Performance: how fast/efficient under specific load. Scalability: how well it handles increasing load by adding resources.

## 17.10 SECURITY TESTING QUESTIONS (Deep Dive)

**Q263: What is security testing and why is it important?**
Testing to identify vulnerabilities, threats, risks. Important because security breaches cause data loss, financial damage, reputation harm, legal consequences, loss of customer trust.

**Q264: What is OWASP Top 10?**
Standard checklist for web app security: Broken Access Control, Cryptographic Failures, Injection, Insecure Design, Security Misconfiguration, Vulnerable Components, Authentication Failures, Software/Data Integrity, Logging/Monitoring, SSRF.

**Q265: What is SQL injection and how do you test it?**
Malicious SQL in input to manipulate queries. Test: enter `' OR 1=1--` in login, verify protection. Prevention: parameterized queries, input validation, least privilege.

**Q266: What is XSS and how do you test it?**
Cross-Site Scripting — injecting malicious scripts. Test: enter `<script>alert('XSS')</script>` in comment, verify sanitization. Prevention: output encoding, input validation, CSP.

**Q267: What is CSRF and how do you test it?**
Cross-Site Request Forgery — tricking user into unwanted action. Test: craft malicious request from another site, verify token protection. Prevention: CSRF tokens, SameSite cookies.

**Q268: What is broken access control?**
Unauthorized access to resources. Examples: IDOR, privilege escalation, missing authorization checks. Test: access resources without proper permissions.

**Q269: What is authentication testing?**
Testing login, passwords, MFA, session management. Test: weak passwords, brute force, session fixation, password reset security, MFA bypass.

**Q270: What is authorization testing?**
Testing access control, role-based permissions. Test: privilege escalation, IDOR, role-based access, function-level access.

**Q271: What is input validation and why is it important?**
Validating user input to prevent injection attacks, ensure data integrity. Test: invalid inputs, boundary values, special characters, SQL injection, XSS.

**Q272: What is data encryption and how do you test it?**
Encrypting data at rest and in transit. Test: verify encryption algorithms, key management, HTTPS enforcement, encrypted storage.

**Q273: What is secure session management?**
Secure session handling: session IDs, timeouts, invalidation, fixation protection. Test: session hijacking, fixation, timeout, concurrent sessions.

**Q274: What is security misconfiguration?**
Default configs, verbose errors, unnecessary features, weak encryption. Test: default credentials, error messages, exposed admin panels, directory listing.

**Q275: What is a security scan and what tools do you use?**
Automated vulnerability scanning. Tools: OWASP ZAP, Burp Suite, Nessus, Qualys, SonarQube.

**Q276: What is penetration testing?**
Simulated attack to find vulnerabilities. Manual, ethical hacking. Different from automated scanning — deeper, more thorough.

**Q277: How do you test API security?**
Test authentication, authorization, input validation, rate limiting, injection, sensitive data exposure, broken access control.

**Q278: What is the difference between authentication and authorization?**
Authentication: who are you? (identity). Authorization: what can you do? (permissions).

**Q279: What is multi-factor authentication (MFA)?**
Multiple verification factors: something you know (password), have (phone), are (biometric). Test: bypass attempts, backup methods, recovery.

**Q280: What is password security and how do you test it?**
Password policies: complexity, length, history, expiration. Test: weak passwords accepted, password reuse, brute force protection.

**Q281: What is data privacy and how does it relate to testing?**
Protecting personal data (GDPR, HIPAA). Test: data encryption, access controls, data retention, anonymization, consent management.

**Q282: What is a security incident and how do you respond?**
Security breach or vulnerability exploitation. Response: assess impact, contain, eradicate, recover, post-mortem, implement prevention.

## 17.11 AGILE AND SCRUM QUESTIONS (Deep Dive)

**Q283: What is Agile and what are its values?**
Methodology valuing: individuals/interactions over processes/tools, working software over documentation, customer collaboration over contract, responding to change over following plan.

**Q284: What is Scrum and what are its roles?**
Most popular Agile framework. Roles: Product Owner (priorities, acceptance), Scrum Master (facilitation, blockers), Development Team (includes QA), QA Engineer (embedded testing).

**Q285: What is a Sprint and what are its ceremonies?**
Fixed time period (2 weeks) for completing work. Ceremonies: Sprint Planning, Daily Standup, Sprint Review, Sprint Retrospective.

**Q286: What is a User Story?**
Feature from user's perspective. Format: "As a [user], I want [feature], so that [benefit]."

**Q287: What is Acceptance Criteria?**
Conditions for user story to be "done." Specific, testable, measurable.

**Q288: What is Definition of Done?**
Shared understanding of "done." Applies to all work: code reviewed, tests passing, acceptance criteria met, no open bugs, documentation updated, approval.

**Q289: How does QA work in Agile?**
Embedded in team, involved from planning, tests stories as developed, reports bugs, retests fixes, runs regression, participates in ceremonies, signs off releases.

**Q290: What is Sprint Planning?**
Meeting at sprint start: select stories, estimate effort, plan work. QA reviews stories, asks questions, estimates testing, identifies risks.

**Q291: What is Daily Standup?**
Daily 15-min meeting: what did yesterday, what today, blockers. QA reports testing progress.

**Q292: What is Sprint Review?**
Sprint end meeting: demo completed work, present testing results, gather feedback.

**Q293: What is Sprint Retrospective?**
Sprint end meeting: discuss what went well, what didn't, action items. QA discusses testing improvements.

**Q294: How do you handle changing requirements in Agile?**
Embrace change, work with product owner, assess impact, adjust test cases, communicate to team, update documentation.

**Q295: What is Kanban and how is it different from Scrum?**
Kanban: continuous flow, no fixed sprints, visualize work, limit WIP. Scrum: fixed sprints, ceremonies, roles. Kanban more flexible, Scrum more structured.

**Q296: What is velocity and how is it used?**
Team's capacity measured in story points per sprint. Used for planning, forecasting, identifying trends.

**Q297: What is a burndown chart?**
Chart showing remaining work vs time. Helps track sprint progress, identify blockers.

**Q298: How do you estimate testing effort in Agile?**
Story points (relative complexity), time-based (hours/days), three-point estimation, historical data, team discussion.

**Q299: What is a spike in Agile?**
Time-boxed research task to reduce uncertainty. Example: investigate third-party API before committing to feature.

**Q300: What is technical debt and how does it affect testing?**
 shortcuts taken for speed, requiring future work. Affects testing: more bugs, harder maintenance, slower development.

**Q301: How do you handle production bugs in Agile?**
Assess severity, create hotfix story, prioritize, test thoroughly, deploy urgently, post-mortem, prevention.

**Q302: What is continuous integration in Agile?**
Code integrated frequently, automated tests run on every commit. Provides immediate feedback, early defect detection.

## 17.12 QA ENGINEER vs SDET QUESTIONS

**Q303: What is the difference between QA Engineer and SDET?**
QA Engineer: quality of process and product, testing activities, test planning, defect management, manual/automation testing. SDET: builds testing infrastructure, develops frameworks/tools, treats testing as software engineering, heavier coding focus.

**Q304: What skills does a QA Engineer need?**
Testing methodologies, test case design, bug reporting, manual testing, basic automation, domain knowledge, communication, attention to detail.

**Q305: What skills does an SDET need?**
Programming (Java/Python/JavaScript), test frameworks, CI/CD, API testing, database knowledge, cloud platforms, Docker, infrastructure as code, debugging, system design.

**Q306: When would you choose QA vs SDET role?**
QA: traditional testing, manual focus, process improvement, smaller teams, less coding. SDET: build test infrastructure, large-scale automation, CI/CD integration, treat testing as engineering.

**Q307: What is the career path for QA to SDET?**
Learn programming, master test frameworks, understand CI/CD, build tools/frameworks, gain system design knowledge, contribute to test infrastructure.

**Q308: What is the difference between Test Engineer and SDET?**
Test Engineer: executes tests, writes test cases, reports bugs, may do some automation. SDET: builds test frameworks, develops tools, infrastructure, treats testing as software development.

**Q309: What is the role of QA in DevOps?**
QA embedded in pipeline, automated testing, continuous testing, quality gates, monitoring, feedback loops.

**Q310: How does SDET differ from Developer?**
SDET focuses on testability, quality infrastructure, developer productivity. Developer focuses on features. Both write code, but different goals.

**Q311: What is shift-left testing and how does SDET enable it?**
Moving testing earlier in SDLC. SDET enables by building tools for early testing, CI/CD integration, test frameworks, automation.

**Q312: What is the future of QA and SDET roles?**
Increasing automation, AI-assisted testing, shift-left/right, continuous testing, quality engineering. QA evolving to quality engineering, SDET becoming standard.

## 17.13 PRACTICAL TESTING QUESTIONS

**Q313: How do you test a login page?**
Test cases: valid login, invalid password, non-existent user, empty fields, SQL injection, XSS, session timeout, remember me, concurrent login, SSO, password reset, account lockout, MFA.

**Q314: How do you test an e-commerce checkout?**
Test cases: add to cart, update quantity, apply discount, shipping address, payment methods, order confirmation, email notification, inventory check, tax calculation, currency handling.

**Q315: How do you test a search feature?**
Test cases: valid search, no results, special characters, SQL injection, XSS, pagination, sorting, filtering, performance with large datasets, autocomplete.

**Q316: How do you test a file upload feature?**
Test cases: valid file types, invalid file types, file size limits, empty file, corrupted file, duplicate filename, concurrent uploads, upload progress, error handling.

**Q317: How do you test a form with multiple fields?**
Test cases: valid data, invalid data, boundary values, required fields, field dependencies, validation messages, submission, error handling, reset.

**Q318: How do you test a multi-step wizard?**
Test cases: complete flow, back/forward navigation, save progress, validation at each step, skip optional steps, session timeout, data persistence.

**Q319: How do you test a dashboard with charts?**
Test cases: data accuracy, chart rendering, different date ranges, filters, export functionality, performance with large datasets, responsive design.

**Q320: How do you test a notification system?**
Test cases: email notifications, SMS notifications, push notifications, in-app notifications, notification preferences, delivery timing, failure handling.

**Q321: How do you test a reporting feature?**
Test cases: report generation, data accuracy, different formats (PDF, Excel, CSV), date ranges, filters, large datasets, performance, scheduled reports.

**Q322: How do you test a user profile feature?**
Test cases: view profile, edit profile, upload photo, change password, delete account, privacy settings, validation, data persistence.

## 17.14 SCENARIO-BASED QUESTIONS (Advanced)

**Q323: A critical bug is found in production. Walk me through your response.**
Assess severity (Critical?), reproduce if possible, notify stakeholders, create hotfix, test thoroughly, deploy urgently, monitor closely, post-mortem, implement prevention measures, update processes.

**Q324: You have 2 days to test a major release. How do you plan?**
Risk-based prioritization, focus on critical paths, smoke + targeted regression, defer low-risk tests, communicate trade-offs, have rollback plan, document assumptions.

**Q325: A developer says "it works on my machine." How do you respond?**
Verify environment differences, check configurations, test in staging/production-like environment, compare environments, document differences, escalate if needed.

**Q326: How do you handle conflicting priorities from stakeholders?**
Understand business impact, present risk-based recommendations, negotiate scope, document decisions, communicate trade-offs clearly.

**Q327: A test automation suite has 50% flaky tests. What do you do?**
Stop-the-line: fix flaky tests before adding new ones. Root cause analysis, prioritize most critical flaky tests, implement stability measures, track flaky rate, set threshold for new tests.

**Q328: How do you test a feature with no documentation?**
Explore the feature, ask developers/product owner, reverse-engineer from code, document findings, flag documentation gaps, be prepared to adjust.

**Q329: You discover a security vulnerability. What do you do?**
Document immediately, assess severity/exploitability, notify security team/management, do not disclose publicly, assist in remediation, verify fix, update security processes.

**Q330: How do you ensure test coverage for a large legacy codebase?**
Risk-based prioritization, focus on critical paths, incremental coverage improvement, characterization tests, refactoring for testability, metrics tracking.

**Q331: A new team member joins. How do you onboard them?**
Share documentation, pair on test cases, review test plans, explain processes, assign mentor, gradual responsibility increase, knowledge sharing sessions.

**Q332: How do you measure and improve test quality?**
Metrics: defect detection rate, escaped defects, coverage, flaky rate, execution time. Improve: root cause analysis, process review, training, tool evaluation, retrospective actions.

**Q333: How do you handle a test that passes but you suspect is wrong?**
Investigate thoroughly, verify expected results, check test data, review requirements, escalate concerns, document findings, don't ignore suspicious results.

**Q334: What if you find a bug but it's not in your assigned module?**
Report it anyway, document clearly, assign to appropriate module/team, don't assume someone else will find it, follow bug reporting process.

**Q335: How do you handle a situation where requirements keep changing?**
Embrace change, work with product owner, assess impact on test cases, update documentation, communicate to team, be flexible in test planning.

**Q336: How do you test performance of a third-party API you don't control?**
Monitor API performance, set timeouts, implement retries, cache responses, test with realistic load, have fallback mechanisms, document SLA.

**Q337: How do you ensure your automated tests are reliable?**
Proper waits, test isolation, unique data, stable environments, root cause analysis for flaky tests, regular maintenance, version control, documentation.

**Q338: What is your approach to test documentation?**
Maintain clear, up-to-date documentation: test plans, test cases, test data, test reports, RTM. Version control, regular reviews, knowledge sharing.

**Q339: How do you balance manual and automated testing?**
Automate repetitive, stable, high-value tests. Manual for exploratory, usability, one-time, rapidly changing. Regular review of automation ROI.

**Q340: What is your approach to continuous learning in testing?**
Stay updated with tools/methodologies, attend conferences, read blogs/books, practice new techniques, share knowledge, mentor others.

**Q341: How do you handle a situation where you disagree with a developer about a bug?**
Present evidence clearly, reference requirements/specs, escalate to lead if needed, be open to alternative interpretations, focus on user impact.

**Q342: What metrics do you track for testing?**
Test execution (pass/fail rates), defect metrics (detection, resolution time), coverage (requirements, code), automation (execution time, flaky rate), efficiency (defects per hour).

**Q343: How do you prioritize bugs when there are too many?**
Severity × Priority matrix, business impact, user impact, risk assessment, stakeholder input, regulatory requirements.

**Q344: What is your approach to test environment management?**
Dedicated environments, infrastructure as code, containerization, automated setup/teardown, configuration management, monitoring, data management.

## 17.15 Module 17 — Exercises

1. Practice answering 10 questions from each difficulty level out loud.
2. For 5 scenario-based questions, write detailed answers with examples.
3. Identify 3 questions you find difficult and research them further.
4. Create your own interview questions based on topics covered.
5. Mock interview: have someone ask you questions and evaluate your answers.

---

# GLOSSARY OF TESTING TERMINOLOGY

| Term | Definition |
|---|---|
| **ACID** | Atomicity, Consistency, Isolation, Durability — database transaction properties |
| **Ad-hoc Testing** | Informal, unplanned testing without test cases |
| **Agile** | Iterative software development methodology valuing flexibility and feedback |
| **API** | Application Programming Interface — rules for software communication |
| **Assertion** | Check verifying actual results match expected results |
| **Automation Testing** | Using tools to execute tests automatically |
| **Beta Testing** | Limited release to external users for feedback |
| **Boundary Value Analysis** | Testing values at edges of input ranges |
| **Bug/Defect** | Flaw in software causing incorrect behavior |
| **CI/CD** | Continuous Integration / Continuous Deployment |
| **Code Coverage** | Metric measuring how much code is executed by tests |
| **Compatibility Testing** | Testing across browsers, OS, devices |
| **Contract Testing** | Testing API contracts between services |
| **CRUD** | Create, Read, Update, Delete database operations |
| **Data-Driven Testing** | Running same test with multiple data sets |
| **Decision Table** | Table mapping condition combinations to actions |
| **Defect** | Flaw in code/document (see Bug) |
| **Deployment** | Releasing software to production environment |
| **End-to-End Testing** | Testing complete user workflows across systems |
| **Error Guessing** | Using experience to guess where bugs might be |
| **Equivalence Partitioning** | Dividing inputs into groups treated the same |
| **Exploratory Testing** | Simultaneous learning, design, and execution |
| **Failure** | Observable incorrect behavior from a defect |
| **Flaky Test** | Test passing/failing inconsistently without changes |
| **Functional Testing** | Testing what software does (features, logic) |
| **HTTP** | HyperText Transfer Protocol — web communication protocol |
| **Integration Testing** | Testing how modules work together |
| **ISTQB** | International Software Testing Qualifications Board |
| **Keyword-Driven Testing** | Tests defined by keywords mapping to actions |
| **Load Testing** | Testing under expected load conditions |
| **Locator** | Way to identify web elements for automation |
| **Manual Testing** | Human-executed testing without automation |
| **Mocking** | Creating fake objects simulating real behavior |
| **Mutation Testing** | Testing test quality by introducing code changes |
| **Non-Functional Testing** | Testing how software performs (performance, security) |
| **OWASP** | Open Worldwide Application Security Project |
| **POM** | Page Object Model — automation design pattern |
| **Pairwise Testing** | Testing all pairs of parameter values |
| **Performance Testing** | Testing speed, stability, scalability |
| **Priority** | How soon a bug should be fixed (business impact) |
| **QA** | Quality Assurance — process-focused quality |
| **QC** | Quality Control — product-focused quality |
| **Regression Testing** | Re-testing after changes to ensure nothing broke |
| **Retesting** | Re-testing a specific fixed defect |
| **Risk-Based Testing** | Prioritizing testing by risk assessment |
| **RTM** | Requirement Traceability Matrix |
| **SDET** | Software Development Engineer in Test |
| **SDLC** | Software Development Life Cycle |
| **Security Testing** | Testing for vulnerabilities and threats |
| **Severity** | How bad a bug is (technical impact) |
| **Smoke Testing** | Quick test of critical functions on new build |
| **Sprint** | Fixed time period (usually 2 weeks) in Scrum |
| **STLC** | Software Testing Life Cycle |
| **Stress Testing** | Testing beyond capacity to find breaking point |
| **Test Case** | Step-by-step test instructions with expected results |
| **Test Environment** | Configured setup mimicking production |
| **Test Plan** | Document defining what/when/how to test |
| **Test Scenario** | High-level "what to test" description |
| **Test Strategy** | High-level testing approach document |
| **UAT** | User Acceptance Testing — final user verification |
| **Unit Testing** | Testing smallest code unit in isolation |
| **Validation** | Checking software satisfies user needs |
| **Verification** | Checking software conforms to specifications |

---

# FINAL REVISION CHECKLIST

Use this checklist to verify your understanding before interviews or project work.

## Fundamentals
- [ ] I can define software testing and explain why it exists
- [ ] I can explain verification vs validation with examples
- [ ] I can distinguish error, defect, bug, and failure
- [ ] I can explain QA vs QC and tester vs QA vs SDET roles
- [ ] I understand SDLC phases and where testing fits
- [ ] I understand STLC phases and their activities

## Testing Types
- [ ] I can explain functional vs non-functional testing
- [ ] I can distinguish smoke, sanity, regression, retesting
- [ ] I understand UAT, alpha, beta testing
- [ ] I can explain load, stress, spike, endurance testing
- [ ] I understand security testing basics (OWASP Top 10)
- [ ] I can explain exploratory and ad-hoc testing

## Manual Testing
- [ ] I can walk through the complete manual testing workflow
- [ ] I can analyze requirements and identify test scenarios
- [ ] I can write professional test cases with all fields
- [ ] I understand positive, negative, and boundary testing
- [ ] I can prepare test data for different scenarios
- [ ] I can create test execution reports

## Test Documentation
- [ ] I can create a test plan, test strategy, test scenario
- [ ] I understand RTM and its purpose
- [ ] I can write a professional bug report
- [ ] I can create test summary and closure reports

## Test Design Techniques
- [ ] I can apply equivalence partitioning and boundary analysis
- [ ] I can create decision tables for complex logic
- [ ] I understand state transition testing
- [ ] I can apply use case, error guessing, pairwise testing
- [ ] I understand risk-based testing and prioritization

## Bug Management
- [ ] I can explain the complete bug lifecycle
- [ ] I can distinguish severity vs priority
- [ ] I can write reproduction steps for bugs
- [ ] I understand reopened, rejected, deferred, duplicate bugs
- [ ] I can handle blocked testing scenarios

## Automation Testing
- [ ] I can explain when to automate vs not automate
- [ ] I understand test automation frameworks and types
- [ ] I can explain POM, locators, wait strategies
- [ ] I understand data-driven and keyword-driven testing
- [ ] I can identify and fix flaky tests
- [ ] I understand parallel execution and reporting

## Programming Fundamentals
- [ ] I understand variables, data types, conditions, loops
- [ ] I can write basic functions and use arrays/objects
- [ ] I understand OOP concepts (encapsulation, inheritance, polymorphism)
- [ ] I understand async programming and JSON
- [ ] I understand HTTP requests and DOM basics
- [ ] I can write basic SQL queries
- [ ] I understand Git/GitHub basics

## Tools
- [ ] I know when to use Jira, TestRail, Zephyr, Azure Test Plans
- [ ] I can use Postman for API testing
- [ ] I understand Selenium, Playwright, Cypress differences
- [ ] I know Jest, Vitest, Mocha, JUnit, PyTest
- [ ] I understand JMeter and k6 for performance testing
- [ ] I know OWASP ZAP and Burp Suite for security
- [ ] I understand SonarQube, ESLint, GitHub Actions, Jenkins

## API Testing
- [ ] I can explain HTTP methods and status codes
- [ ] I can test authentication and authorization
- [ ] I understand JWT testing
- [ ] I can perform schema validation
- [ ] I understand API chaining and environment variables
- [ ] I can test rate limiting and API security

## Database Testing
- [ ] I can test CRUD operations
- [ ] I understand constraints and referential integrity
- [ ] I understand transactions and ACID properties
- [ ] I can test data consistency and integrity
- [ ] I understand SQL validation queries
- [ ] I know MongoDB and PostgreSQL testing basics

## Performance & Security
- [ ] I can explain response time, throughput, latency
- [ ] I understand bottlenecks, memory leaks, CPU utilization
- [ ] I can test authentication, authorization, input validation
- [ ] I understand SQL injection, XSS, CSRF, OWASP Top 10

## Advanced Concepts
- [ ] I understand test pyramid, testing trophy
- [ ] I can explain shift-left, shift-right, continuous testing
- [ ] I understand risk-based testing and code coverage
- [ ] I know mocking, stubbing, fixtures, test doubles
- [ ] I understand contract testing and component testing
- [ ] I can explain CI/CD testing and test environment management

## Professional Workflow
- [ ] I understand Agile, Scrum, Sprint, User Story
- [ ] I can write acceptance criteria and Definition of Done
- [ ] I understand QA's role in sprint ceremonies
- [ ] I can perform test estimation
- [ ] I understand release testing and QA sign-off

## Interview Preparation
- [ ] I can answer 150+ interview questions confidently
- [ ] I can explain concepts with examples
- [ ] I can handle scenario-based questions
- [ ] I can discuss real-world testing experiences

---

## Document Information

- **Title:** Software Testing: The Complete Master Guide
- **Scope:** Beginner to Advanced Industry-Level
- **Modules:** 17
- **Interview Questions:** 344
- **Last Updated:** 2026-11-30

**End of Document**
