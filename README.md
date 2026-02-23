# Mock Server API Testing – CRUD Operations

## Project Overview

This project demonstrates API Testing of CRUD (Create, Read, Update, Delete) operations using a locally built Mock Server (Node.js + Express) and tested using Postman.
This project showcases practical API Testing skills.
---

##  Tech Stack

- Node.js  
- Express.js  
- Postman  
- VS Code  
- JSON (users.json as mock database)

---

## Project Structure

```
mock-server-api-testing/
│
├── screenshot/
│   ├── get_request.png
│   ├── post_request.png
│   ├── put_request.png
│   ├── patch_request.png
│   └── delete_request.png
│
├── mock server api testing.postman_collection.json
├── server.js
├── users.json
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

##  Setup Instructions

###  Clone Repository

```bash
git clone https://github.com/tanisha13162/mock-server-api-testing.git
cd mock-server-api-testing

##  API Endpoints

### GET – Fetch All Users

**Endpoint:**
```
GET /users
```

**Expected Status Code:** `200 OK`

Screenshot:  
![GET Request](screenshot/get_request.png)

---

### 2. POST – Create New User

**Endpoint:**
```
POST /users
```

**Expected Status Code:** `201 Created`

 Screenshot:  
![POST Request](screenshot/post_request.png)

---

### 3. PUT – Update User (Full Update)

**Endpoint:**
```
PUT /users/:id
```

**Expected Status Code:** `200 OK`

 Screenshot:  
![PUT Request](screenshot/put_request.png)

---

### 4. PATCH – Partial Update

**Endpoint:**
```
PATCH /users/:id
```

**Expected Status Code:** `200 OK`

📸 Screenshot:  
![PATCH Request](screenshot/patch_request.png)

---

### 5. DELETE – Remove User

**Endpoint:**
```
DELETE /users/:id
```

**Expected Status Code:** `200 OK` or `204 No Content`

 Screenshot:  
![DELETE Request](screenshot/delete_request.png)

---

##  Test Scenarios Covered

- Validate status codes  
- Validate response body  
- Verify data creation  
- Verify full update  
- Verify partial update  
- Verify deletion  
- Verify invalid ID handling  

---

##  Postman Collection

Included in the repository:

```
mock server api testing.postman_collection.json
```


##  Skills Demonstrated

- REST API Understanding  
- CRUD Operations Testing  
- Mock Server Setup  
- Postman Testing  
- JSON Data Handling  
- GitHub Project Structuring  
- Basic Backend Validation  

---

## Future Enhancements

- Add automated Postman test scripts  
- Add negative test cases  
- Integrate Newman with CI/CD  
- Add detailed test case documentation  

---

## Author

Tanisha Bafna  
Aspiring QA / API Tester  
GitHub Portfolio Project  

---

##  Portfolio Highlights

- Clean project structure  
- Screenshots included  
- Postman collection uploaded  
- Complete CRUD coverage  
