# MySQL Database Setup Guide

Follow these steps to initialize and populate the MySQL database.

## Prerequisites
- Make sure you have MySQL Server installed and running on your local machine.
- Make sure you have a terminal access tool or MySQL client (like MySQL Workbench, DBeaver, or command line).

## Setup Steps

1. **Log in to your MySQL server** via command line:
   ```bash
   mysql -u root -p
   ```
   *(Enter your root password when prompted)*

2. **Execute the schema file** to create the database and tables:
   ```sql
   SOURCE path/to/schema.sql;
   ```
   *Or from your terminal directly:*
   ```bash
   mysql -u root -p < schema.sql
   ```

3. **Execute the seed file** to insert initial products, categories, and reviews:
   ```sql
   SOURCE path/to/seed.sql;
   ```
   *Or from your terminal directly:*
   ```bash
   mysql -u root -p < seed.sql
   ```

## Configuration for Backend
When setting up the backend server, copy the configuration details (database name: `gadget_store`, user: `root`, password) into the `.env` file inside the `backend` folder.
