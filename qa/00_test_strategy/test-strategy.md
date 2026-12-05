# Test Strategy – MERN E-commerce Application

## 1. Purpose
This document defines the overall testing approach for the MERN-based
e-commerce application. It describes what will be tested, how it will be
tested, and the deliverables produced during the QA process.

## 2. Project Overview
The application is a MERN stack e-commerce system consisting of:
- Frontend: React
- Backend: Node.js API
- Database: MongoDB

Core features include product browsing, cart management, and system health APIs.

## 3. Test Objectives
- Verify that core e-commerce features function as expected
- Identify functional, UI, and API defects
- Ensure application stability before release
- Validate API availability and correctness

## 4. Scope of Testing

### In Scope
- Manual functional testing of UI
- API testing using Postman
- UI automation testing using Cypress
- API automation testing using Jest and Supertest
- Basic performance and security checks

### Out of Scope
- Real payment gateway testing
- Production-level load testing
- Third-party service validation

## 5. Test Types
- Smoke Testing
- Functional Testing
- Regression Testing
- Exploratory Testing
- API Testing
- Basic Non-Functional Testing

## 6. Test Environment
- Local development environment
- Test database
- Browsers: Chrome, Firefox

## 7. Test Tools
- Manual Testing: Test cases in Markdown
- API Testing: Postman
- UI Automation: Cypress
- API Automation: Jest + Supertest
- Bug Tracking: Markdown-based bug reports

## 8. Entry and Exit Criteria

### Entry Criteria
- Application builds successfully
- Required features are available for testing

### Exit Criteria
- All critical test cases executed
- No open critical defects
- Test reports completed

## 9. Deliverables
- Test Strategy document
- Test scenarios and test cases
- API test collections
- Automation scripts
- Bug reports
- Test summary reports
