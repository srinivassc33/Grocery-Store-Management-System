# Grocery Store Management System

A management system to help a grocery store manage inventory, billing, users, etc.

## Table of Contents

- [Overview](#overview)  
- [Features](#features)  
- [Architecture & Modules](#architecture--modules)  
- [Tech Stack](#tech-stack)  
- [Prerequisites](#prerequisites)  
- [Getting Started / Setup](#getting-started--setup)  
- [Usage](#usage)  
- [Database Schema](#database-schema)  
- [Project Structure](#project-structure)  
- [Contributing](#contributing)  
- [License](#license)  
- [Contact / Author](#contact--author)

## Overview

This project implements a Grocery Store Management System to automate and streamline operations such as:  
- Inventory / product management  
- Billing / checkout
- order management 

It is intended as a small to medium scale system for grocery / retail shops.

## Features

Some of the core features (depending on implementation) might include:

- Add / update / delete products  
- Generate bills / invoices  
- Search products    
- View past bills / reports  
- UI / frontend to interact with the system  

## Architecture & Modules

This project is organized into major modules (as seen in the repo):  
- **Backend** — business logic, APIs, database interactions  
- **UI (Frontend)** — user interface, presentation layer  
- **Database** — schema, scripts, migrations  

These layers separate concerns and make the system easier to maintain.

## Tech Stack

_(You should fill in or adjust based on your actual implementation.)_

- Backend: e.g. Python and Flask.  
- Frontend: HTML, CSS, JavaScript, framework (React)  
- Database: MySQL 

## Prerequisites

Before you start, ensure you have the following installed:

- Programming language runtime (e.g. Python, Javascript, etc.)  
- Package manager / build tools (pip)  
- Database server (MySQL)  

## Getting Started / Setup

Here’s a general guide on how to get the project up and running:

🛠 Steps to Set Up and Run with Flask
1. Extract the ZIP

Go to your Downloads folder (or wherever the ZIP is).

Right-click → Extract All → choose a folder (e.g., C:\Users\YourName\Desktop\Grocery-Store-Management-System).

2. Install Python

Make sure you have Python 3.10+ installed.

Check in terminal (Command Prompt or PowerShell):

python --version

or

py --version

If not installed, download Python

3. Open Project Folder

Open Command Prompt / PowerShell and navigate to your extracted project folder:

cd Desktop\Grocery-Store-Management-System

4. Create Virtual Environment (recommended)
python -m venv venv

Activate it:

Windows (cmd):
venv\Scripts\activate

PowerShell:
.\venv\Scripts\Activate

Linux/Mac:
source venv/bin/activate

5. Install Dependencies

If not, install Flask + MySQL connector manually:
pip install flask mysql-connector-python


(You may also need flask-cors for API calls.)

pip install flask-cors

6. Set Up MySQL Database

Open MySQL Workbench or terminal.

Create database:

CREATE DATABASE gs;


Import the SQL schema (likely in the Database/ or DataBase/ folder). Example:

mysql -u root -p gs < Database/schema.sql


Update database credentials in your project (usually in sql_connection.py):

connection = mysql.connector.connect(
    host='localhost',
    user='root',
    password='yourpassword',
    database='gs'
)

7. Run the Flask Server

Inside the Backend folder (where app.py or server.py exists), run:

python app.py
or
flask run

By default, Flask starts at:
http://127.0.0.1:5000/

8. Run the Frontend

Open the UI folder → double-click index.html to open in your browser.

If APIs are working, your UI should connect to backend (localhost:5000).

9. Verify

Try hitting the API directly in browser:
http://127.0.0.1:5000/getProducts


If you see JSON data, Flask backend is working fine.
