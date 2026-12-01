# API Testing: Restful-booker

[![API tests]((https://github.com/UlianaStah/api-testing-restful-booker/actions/workflows/tests.yml/badge.svg)](https://github.com/UlianaStah/api-testing-restful-booker/actions/workflows/tests.yml)
![Mocha](https://img.shields.io/badge/Mocha-v12-8D6748)
![Chai](https://img.shields.io/badge/Chai-v6-A30701)
![Axios](https://img.shields.io/badge/Axios-v1-5A29E4)
![Node.js](https://img.shields.io/badge/Node.js-v18+-339933)
![Language](https://img.shields.io/badge/Language-JavaScript-F7DF1E)

Automated REST API tests for [Restful-booker](https://restful-booker.herokuapp.com/), a practice API for hotel bookings. The project covers authentication, the full create-read-update-delete cycle for bookings, a health check, and negative scenarios. It also documents two bugs found in the API.

![Test report summary](docs/images/report.png)

## What is tested

20 test cases across all 8 endpoints of the API (18 run in CI, and 2 are skipped because they expose known API bugs, see below):

| Area | Endpoints | Examples |
|---|---|---|
| Authentication | `POST /auth` | valid login, wrong password, wrong username, missing username |
| Bookings (read) | `GET /booking`, `GET /booking/{id}` | list, filter by first name, existing and non-existing ID |
| Bookings (create) | `POST /booking` | valid data, missing field, wrong data type |
| Bookings (change) | `PUT`, `PATCH`, `DELETE /booking/{id}` | with and without a token |
| Health check | `GET /ping` | server responds |
| Full flow | all of the above | create, read, update, delete, read again |

The full list with steps, expected and actual results: [docs/test-cases.md](docs/test-cases.md)

## Tech stack

- Node.js
- Mocha (test runner)
- Chai (assertions)
- Axios (HTTP requests)
- Mochawesome (HTML report)
- GitHub Actions (runs the tests on every push)
- Postman (manual exploration before automating)

## Project structure

```
├── .github/workflows/   # CI configuration
├── docs/                # test cases and images
├── helpers/             # reusable code: settings, token, booking requests
└── tests/               # test files grouped by area
```

## How to run

You need [Node.js](https://nodejs.org/) installed.

```
git clone https://github.com/UlianaStah/api-testing-restful-booker.git
cd api-testing-restful-booker
npm install
npm test
```

To run the tests and create an HTML report:

```
npm run test:report
```

The report is saved in `mochawesome-report/mochawesome.html`.

## Known issues found

Testing found two bugs in the API. The tests for them are skipped (`it.skip`) with a comment in the code, so the test run stays green while the bugs stay documented.

**1. Missing `firstname` causes a server error (TC-10)**
- **Steps:** `POST /booking` with a body that has no `firstname`
- **Expected:** a 4xx status with an error message, and no booking created
- **Actual:** `500 Internal Server Error`

**2. Text instead of a number is accepted as the price (TC-11)**
- **Steps:** `POST /booking` with `"totalprice": "abc"`
- **Expected:** a 4xx status, and no booking created
- **Actual:** `200`, and the booking is created with `"totalprice": null`

