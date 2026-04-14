# MyStreeT - Sneaker Shopping Application

A full-stack sneaker e-commerce application built with Angular (frontend) and Spring Boot (backend).

## Project Overview

MyStreeT is a capstone project that demonstrates foundational full-stack development skills including:
- Modern frontend development with Angular
- RESTful API design with Spring Boot
- Database management with PostgreSQL/H2
- Authentication and authorization
- Shopping cart and checkout flow
- Admin product management

## Tech Stack

### Frontend
- **Framework**: Angular 17
- **Language**: TypeScript
- **Styling**: SCSS
- **HTTP Client**: Angular HttpClient
- **Routing**: Angular Router

### Backend
- **Framework**: Spring Boot 3.2.4
- **Language**: Java 17
- **Database**: MySql 
- **ORM**: Spring Data JPA / Hibernate
- **Security**: Spring Security with JWT
- **API Documentation**: SpringDoc OpenAPI (Swagger)
- **Build Tool**: Maven

## Features

### User Features
- Browse sneaker products with filters (brand, size)
- View detailed product information
- Add/remove items from shopping cart
- Quantity management
- User registration and login
- Checkout with mock payment
- View order history

### Admin Features
- Add new products
- Edit existing products
- Delete products
- Manage product inventory

## Project Structure

```
mystreeT_Angular/
├── backend/                 # Spring Boot backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/mystreet/
│   │   │   │   ├── entity/          # JPA entities
│   │   │   │   ├── repository/      # Data repositories
│   │   │   │   ├── service/         # Business logic
│   │   │   │   ├── controller/      # REST controllers
│   │   │   │   ├── dto/             # Data transfer objects
│   │   │   │   ├── config/          # Configuration classes
│   │   │   │   ├── security/        # Security components
│   │   │   │   └── exception/       # Exception handling
│   │   │   └── resources/
│   │   │       ├── application.yml  # Application configuration
│   │   └── test/                    # Unit tests
│   └── pom.xml                      # Maven dependencies
│
├── frontend/                # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/         # UI components
│   │   │   ├── services/           # HTTP services
│   │   │   ├── models/             # TypeScript interfaces
│   │   │   ├── guards/             # Route guards
│   │   │   ├── app.component.*     # Root component
│   │   │   ├── app.config.ts       # App configuration
│   │   │   └── app.routes.ts       # Route definitions
│   │   ├── assets/                 # Static assets
│   │   ├── styles.scss             # Global styles
│   │   └── index.html              # HTML entry point
│   ├── angular.json                # Angular CLI config
│   ├── package.json                # NPM dependencies
│   └── tsconfig.json               # TypeScript config
│
└── docs/                    # Documentation
```

## Getting Started

### Prerequisites

- **Java 17** or higher
- **Node.js 18** or higher
- **npm** or **yarn**
- **PostgreSQL 14+** (for production mode)
- **Maven 3.8+** (or use Maven wrapper)
- **Git**

### Installation

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd mystreeT_Angular
```

#### 2. Backend Setup

```bash
cd backend

# Option 1: Using Maven wrapper (recommended)
# On Windows
mvnw.cmd clean install

# On Linux/Mac
./mvnw clean install

# Option 2: Using system Maven
mvn clean install
```

#### 3. Database Setup

**Option A: Development (H2 - In-Memory)**

No setup required. H2 will auto-create the database.

**Option B: Production (PostgreSQL)**

```bash
# Install PostgreSQL and create database
createdb mystreetdb

# Or using psql
psql -U postgres
CREATE DATABASE mystreetdb;
\q
```

Update `application.yml` with your PostgreSQL credentials if different from defaults.

#### 4. Run Backend

```bash
# Development mode (H2 database)
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Production mode (PostgreSQL)
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

Backend will start on `http://localhost:8080`

#### 5. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will start on `http://localhost:4200`

## API Documentation

### Swagger UI

Once the backend is running, access the interactive API documentation:

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs JSON**: http://localhost:8080/api-docs

### H2 Console (Development Only)

Access the H2 database console at: http://localhost:8080/h2-console

- **JDBC URL**: `jdbc:h2:mem:mystreetdb`
- **Username**: `sa`
- **Password**: (leave empty)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Products
- `GET /api/products` - Get all products (with optional filters: ?brand=Nike&size=9)
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/{id}` - Update product (admin only)
- `DELETE /api/products/{id}` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/mine` - Get current user's orders
- `GET /api/orders/{id}` - Get order details

## Default Users

### Admin User
- **Email**: `admin@mystreet.com`
- **Password**: `admin123`
- **Admin**: Yes

### Regular User
- **Email**: `user@mystreet.com`
- **Password**: `user123`
- **Admin**: No

## Testing

### Backend Tests

```bash
cd backend

# Run all tests
mvn test

# Run tests with coverage
mvn test jacoco:report

# Coverage report location
# target/site/jacoco/index.html
```

### Frontend Tests

```bash
cd frontend

# Run unit tests
npm test

# Run tests with coverage
npm test -- --code-coverage
```

## Build for Production

### Backend

```bash
cd backend
mvn clean package -DskipTests

# JAR file will be created in target/
java -jar target/mystreet-backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

### Frontend

```bash
cd frontend
npm run build

# Production files will be in dist/mystreet-frontend/
```

## Environment Configuration

### Backend Profiles

The application supports two profiles:

1. **dev** (default): Uses H2 in-memory database
2. **prod**: Uses PostgreSQL

Configure in `application.yml` or via command line:

```bash
# Using dev profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Using prod profile
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

### Frontend Environment

API proxy is configured in `proxy.conf.json` to forward `/api` requests to `http://localhost:8080`.

## Troubleshooting

### Backend Issues

**Port 8080 already in use**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8080
kill -9 <PID>
```

**Database connection errors**
- Ensure PostgreSQL is running
- Verify credentials in `application.yml`
- Check if database `mystreetdb` exists

### Frontend Issues

**Port 4200 already in use**
```bash
ng serve --port 4300
```

**API calls failing**
- Ensure backend is running on port 8080
- Check proxy configuration in `proxy.conf.json`
- Check browser console for CORS errors

## Development Workflow

### Sprint Plan

#### Sprint 1: Foundations & Catalog
- [x] Project scaffolding
- [x] Database setup
- [x] Product entity and repository
- [x] Product REST endpoints
- [x] Product list and detail pages
- [x] Seed data

#### Sprint 2: Auth & Cart (To Do)
- [ ] User registration and login
- [ ] JWT authentication
- [ ] Shopping cart (localStorage)
- [ ] Cart management UI

#### Sprint 3: Checkout & Admin (To Do)
- [ ] Checkout flow
- [ ] Order creation
- [ ] Order history
- [ ] Admin product CRUD
- [ ] Testing and documentation

## Contributing

This is a capstone project. For any questions or issues:
1. Check existing documentation
2. Review API documentation at `/swagger-ui.html`
3. Consult the project specification document

## License

This is an educational project created for certification purposes.

## Acknowledgments

- Spring Boot Documentation
- Angular Documentation
- MyStreeT Project Specification
- Foundation Skills Matrix
