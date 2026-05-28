# CMSC 129 Lab 4 - Test Driven Development

## Daily Money Counter Assistance (DMCA)

DMCA is a simple single-resource CRUD web application expense tracker that allows users to record, view, update, and delete expenses. Each expense includes a title, amount, description, and date. The application uses a React frontend, an Express/Node.js backend, and an in-memory array as the data storage. The main focus of this project is applying Test-Driven Development through unit, integration, and system tests.

Check it out: [Click me to open DMCA](https://lab4tdd.vercel.app/)

---

### Folder Structure

```
expense-tracker/
├── .github/
│   └── workflows/
│       └── ci.yml
├── backend/
├── frontend/
│   └── src/
├── tests/
│   ├── integration/
│   ├── system/
│   └── unit/
├── .gitignore
├── jest.config.js
├── package-lock.json
├── package.json
├── vite.config.js
├── playwright.config.js
└── README.md
```

---

## User Stories

- As a user, I want to record my expenses with title, amount, date and description so that I can keep track of them.

- As a user, I want to view my expenses with hidden description so that I can track my spending without much visual clutter.

- As a user, I want to edit and delete recorded expenses so that I rectify or remove incorrect recorded information.

## Tech Stack

- Frontend: React JS
- Backend: Node.js and Express.js
- Data Storage: In-memory array
- Unit testing: Jest and React Testing Library
- Integration Testing: Jest and Supertest
- System / E2E Testing: Playwright
- Deployment: Vercel
- CI/CD Workflow: GitHub Actions

## Testing strategy

### Unit

| Feature being tested                                                                | Specification                                           | Rationale                                                                                                                                    |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| The user should be able to input correct numerical values for amount.               | Amount accepted will be only positive numerical values. | An expense tracker only tracks expenses and not saving. This ensures that the user can only record valid values which minimizes user errors. |
| The application should limit the amount of characters for the title of the expense. | Title string will be limited to 20 characters only.     | This ensures that the title will be short and succinct which makes the viewing of expenses uncluttered.                                      |
| The amount should only accept proper monetary value in terms of centavos.           | The amount will be limited to 2 decimal places only.    | Money can only have 2 decimal places in counting centavos at maximum.                                                                        |

### Integration

| Feature being tested                                                    | Specification                                                                      | Rationale                                                                   |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| A new expense object is properly created using http requests.           | POST request should create a new object with proper values.                        | Correct data should be uploaded to the database using filters and checkers. |
| Request an edit using an expense ID returns the correct expense object. | Edited values using an ID should be valid and submitted to the database via PUT.   | So that the correct expense object is modified properly.                    |
| Complete expense record should be retrieved for displaying.             | All expenses inside the array database should be retrieved through the GET method. | This enables the user to see all of the recorded expenses.                  |

### System

| Feature being tested                                                                                                       | Specification                                                                                                                  | Rationale                                                |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| As a user, I want to record my expenses with title, amount, date and description so that I can keep track of them.         | → Write expense information in the form <br>→ Click submit<br>→ Display the expense in the list.                               | This is to ensure that the expense is tracked properly.  |
| As a user, I want to view my expenses with hidden description so that I can track my spending without much visual clutter. | → Navigate to homepage <br>→ Scroll down to find more expenses <br>→ Click an expense <br>→ Description should be displayed.   | This ensures that the list of expenses has less clutter. |
| As a user, I want to edit and delete recorded expenses so that I rectify or remove incorrect recorded information.         | → Click edit on a specific expense <br>→ Edit the fields<br>→ Click save<br>→ The edited expense should be displayed properly. | This ensures that the expense is edited correctly.       |

## Setup instructions

Install dependencies

Run instructions

Vercel Link

## Test Results
### Unit Test <br>
![Unit test Screenshot](images/unit_test.png)

### Integration
![Integration test Screenshot](images/integration_test.jpg)

### System
![System test Screenshot](images/system_test.jpg)

## CI/CD Setup
How does it work?

The workflow that uses GitHub Actions will be triggered every time a push or a pull request is done on the main branch as specified by the "on" part of the workflow file.

### Unit Test
Failing tests <br>
![Unit test in CI Pipeline - Fail](images/unit_test_ci_fail.png)

Passing tests <br>
![Unit test in CI Pipeline - Pass](images/unit_test_ci_pass.png)

### Integration
Failing tests <br>
![Integration test in CI Pipeline - Fail](images/integration_test_ci_fail.png)

Passing tests <br>
![Integration test in CI Pipeline - Pass](images/integration_test_ci_pass.png)

### System
Failing Tests <br>
<img width="1438" height="211" alt="image" src="https://github.com/user-attachments/assets/9a475be3-8b13-4a83-a6f3-7c266b75c00c" />

Passing tests <br>
<img width="606" height="317" alt="image" src="https://github.com/user-attachments/assets/1b2cf4b6-a0f6-4e80-83f2-804180697f05" />


### Reflection
The most difficult part of writing tests before code was thinking about the **expected behavior before seeing the implementation**. It was tempting to build the route or UI first, but the TDD process forced me to define what correct behavior should look like through tests. Writing tests first changed the way I designed the code because I had to separate the **logic from the API and UI**. For example, amount and title validation became separate functions so they could be tested directly with unit tests. The integration tests also helped me design clearer API behavior, such as returning **201** when an expense is created and **200** when expenses are retrieved. Overall, TDD made the project more structured because each feature had to be proven by a failing test first, then implemented with only enough code to pass.
