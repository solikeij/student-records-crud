# Student Records Manager

Team motto: Grass is green 
Team motto: Code together, ship together. 
Team motto: Confirm first, delete later 
Team motto: Test twice, merge once. 

AppDev Prelim Laboratory Activity 2 - Group 2

A PHP and MySQL CRUD application for managing student records. It uses PHP 8.3 and Apache for the app, MySQL 8 for storage, and phpMyAdmin for database administration.

## Team Members and Roles


| Team member | Role | Main files |
| --- | --- | --- |
| Member 1 - `King James De Matta` | Project setup and shared database/API configuration | `index.html`, `README.md`, `database/`, `config/db.php`, `js/api.js` |
| Member 2 - `Donovanne Dedicatoria` | Create student records | `api/create.php`, `js/create.js` |
| Member 3 - `Matthew De Mesa` | Read and search student records | `api/read.php`, `js/read.js` |
| Member 4 - `Sam Datoy` | Update student records | `api/update.php`, `js/update.js` |
| Member 5 - `Myche Gerald David` | Delete student records and styling | `api/delete.php`, `js/delete.js`, `css/style.css` |

## Requirements

- Docker Desktop with Docker Compose
- Git, if you are cloning the repository

## Set Up Docker

1. Clone the repository into the Docker setup's `src` directory. For this project, the expected location is:

   ```text
   C:/docker-php83/src/GroupingsLabAct2/student-records-crud
   ```

2. Open a terminal in the Docker setup directory, where `docker-compose.yml` is located:

   ```powershell
   cd C:/docker-php83
   ```

3. Start the PHP app, MySQL, and phpMyAdmin containers:

   ```powershell
   docker compose up --build -d
   ```

4. Confirm the containers are running:

   ```powershell
   docker compose ps
   ```

The project folder is mounted into the PHP container, so code changes appear without rebuilding. To stop the containers, run `docker compose down` from `C:/docker-php83`.

## Import the Database

1. Open phpMyAdmin at [http://localhost:8081](http://localhost:8081).
2. Sign in to the MySQL server using the credentials configured in `C:/docker-php83/docker-compose.yml`:

   ```text
   Username: root
   Password: rootpassword
   ```

3. Select **Import** in phpMyAdmin.
4. Choose this project's `database/database.sql` file and click **Import** or **Go**.
5. Confirm that the `student_records` database and its `students` table appear in the database list.

The SQL file creates the database and table if they do not already exist. The MySQL service's Docker network hostname is `db`; the PHP app uses that hostname in `config/db.php`. Do not change it to `localhost` when PHP and MySQL are running in separate containers.

## Run the App

Open the project at:

[http://localhost:8083/GroupingsLabAct2/student-records-crud/](http://localhost:8083/GroupingsLabAct2/student-records-crud/)

The API files are under the `api/` folder. For example, open:

[http://localhost:8083/GroupingsLabAct2/student-records-crud/api/create.php](http://localhost:8083/GroupingsLabAct2/student-records-crud/api/create.php)

The create endpoint must receive a POST request to insert a record; opening it directly in a browser sends a GET request.

## Database Connection Settings

The current Docker Compose configuration uses:

```text
Host: db
Database: student_records
Username: root
Password: rootpassword
```

These values must match the MySQL service in `C:/docker-php83/docker-compose.yml`. When using a different MySQL setup, update `config/db.php` to match that server's host, database name, username, and password.

## Stop the App

From `C:/docker-php83`, run:

```powershell
docker compose down
```

The MySQL data is stored in the `db_data` Docker volume and remains when the containers are stopped. Removing that volume deletes the stored database data.
