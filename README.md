# TalentBridge Job Search and Filter Module

A comprehensive full-stack job search and filtering system built with **React**, **Spring Boot**, and **PostgreSQL** for internal employee job mobility.

## 🚀 Features

- **Advanced Job Search & Filtering**: Search by keywords, department, location, experience level, job type, and skills
- **Real-time Results**: Dynamic filtering with pagination and sorting options
- **Responsive Design**: Mobile-first UI that works on all devices
- **RESTful API**: Well-structured Spring Boot backend with comprehensive endpoints
- **Database Integration**: PostgreSQL database with optimized queries and indexing
- **Professional UI**: Clean, modern interface with intuitive user experience

## 🛠 Tech Stack

### Backend
- **Spring Boot 3.2.0** - Java framework for building the REST API
- **PostgreSQL** - Relational database for data storage
- **Spring Data JPA** - Data access layer with repository pattern
- **Maven** - Dependency management and build tool

### Frontend
- **React 18** - Modern JavaScript library for building user interfaces
- **React Query** - Data fetching and caching library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests
- **React Select** - Advanced select component for multi-select filters

### Database
- **PostgreSQL 13+** - Primary database
- **Optimized Indexes** - For fast query performance
- **Foreign Key Constraints** - Data integrity

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Java 17 or higher**
- **Node.js 16+ and npm**
- **PostgreSQL 13+ server**
- **Maven 3.6+**

## ⚡ Quick Start

### 1. Database Setup

First, set up PostgreSQL and create the database:

```sql
-- Connect to PostgreSQL as superuser
CREATE DATABASE talentbridge_db;
CREATE USER talentbridge_user WITH PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE talentbridge_db TO talentbridge_user;
```

Run the database setup scripts:

```bash
# Navigate to database folder
cd database

# Run setup script (creates tables and indexes)
psql -U talentbridge_user -d talentbridge_db -f 01_setup.sql

# Run sample data script (inserts test data)
psql -U talentbridge_user -d talentbridge_db -f 02_sample_data.sql
```

### 2. Backend Setup (Spring Boot)

```bash
# Navigate to backend folder
cd backend

# Install dependencies and build
mvn clean install

# Run the Spring Boot application
mvn spring-boot:run
```

The backend API will be available at: `http://localhost:8080`

### 3. Frontend Setup (React)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The React application will be available at: `http://localhost:3000`

## 🔧 Configuration

### Backend Configuration

Edit `backend/src/main/resources/application.properties` to configure your database connection:

```properties
# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/talentbridge_db
spring.datasource.username=talentbridge_user
spring.datasource.password=your_password

# Server Configuration
server.port=8080
```

### Frontend Configuration

Create `frontend/.env` for environment variables:

```bash
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

## 📚 API Endpoints

### Job Search APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/jobs/search` | Advanced job search with filters |
| GET    | `/api/jobs` | Get all jobs with pagination |
| GET    | `/api/jobs/{id}` | Get job details by ID |
| GET    | `/api/jobs/filters` | Get all filter options |
| GET    | `/api/jobs/department/{dept}` | Get jobs by department |
| POST   | `/api/jobs/recommendations` | Get job recommendations |

### Example API Request

```javascript
// Advanced job search
POST /api/jobs/search
{
  "keyword": "software engineer",
  "department": "Engineering",
  "location": "Remote",
  "experienceLevel": "Mid Level",
  "skills": ["JavaScript", "React"],
  "page": 0,
  "size": 10,
  "sortBy": "postedDate",
  "sortDirection": "DESC"
}
```

## 🏗 Project Structure

```
talentbridge-job-search-module/
├── backend/                    # Spring Boot backend
│   ├── src/main/java/com/talentbridge/jobsearch/
│   │   ├── entity/            # JPA entities
│   │   ├── repository/        # Data repositories
│   │   ├── service/           # Business logic
│   │   ├── controller/        # REST controllers
│   │   ├── dto/              # Data transfer objects
│   │   └── config/           # Configuration classes
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/                  # React frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API services
│   │   └── styles/          # CSS styles
│   ├── public/
│   └── package.json
├── database/                 # Database scripts
│   ├── 01_setup.sql         # Table creation
│   └── 02_sample_data.sql   # Sample data
└── docs/                    # Documentation
```

## 🎯 Key Features Implementation

### Advanced Search & Filtering
- **Keyword Search**: Full-text search across job titles and descriptions
- **Multi-Filter Support**: Department, location, job type, experience level
- **Skills Matching**: Multi-select skills filtering
- **Salary Range**: Min/max salary filtering
- **Sorting Options**: Sort by date, title, deadline, relevance

### Performance Optimizations
- **Database Indexing**: Strategic indexes on commonly queried fields
- **Pagination**: Server-side pagination for large result sets
- **Query Optimization**: Efficient JPA queries with minimal N+1 problems
- **Frontend Caching**: React Query for intelligent data caching

### Responsive Design
- **Mobile-First**: Designed for mobile devices first
- **Adaptive Layout**: Grid system that adapts to screen size
- **Touch-Friendly**: Large touch targets and intuitive gestures
- **Progressive Enhancement**: Works on all modern browsers

## 🧪 Testing

### Backend Testing
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚢 Production Deployment

### Backend Deployment
1. Build the JAR file: `mvn clean package`
2. Deploy `target/job-search-module-1.0.0.jar` to your server
3. Configure production database connection
4. Run with: `java -jar job-search-module-1.0.0.jar`

### Frontend Deployment
1. Build for production: `npm run build`
2. Deploy the `build` folder to your web server
3. Configure API base URL for production

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Verify PostgreSQL is running
   - Check database credentials in application.properties
   - Ensure database exists and user has permissions

2. **CORS Errors**
   - Verify CORS configuration in Spring Boot
   - Check if frontend and backend URLs match

3. **Port Conflicts**
   - Backend default port: 8080
   - Frontend default port: 3000
   - Change ports in configuration if needed

### Debug Mode

Enable debug logging in backend:
```properties
logging.level.com.talentbridge=DEBUG
logging.level.org.springframework.web=DEBUG
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please contact the development team or create an issue in the project repository.

---

Built with ❤️ for TalentBridge Internal Job Portal
