-- Create the database
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'elearning')
BEGIN
    CREATE DATABASE elearning;
END
GO

USE elearning;
GO

-- Create users table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[users]') AND type in (N'U'))
BEGIN
    CREATE TABLE users (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(120) NOT NULL,
        email NVARCHAR(180) NOT NULL UNIQUE,
        password NVARCHAR(120) NOT NULL,
        role NVARCHAR(20) NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'instructor', 'admin')),
        createdAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        updatedAt DATETIME2 NOT NULL DEFAULT GETDATE()
    );
END
GO

-- Create categories table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[categories]') AND type in (N'U'))
BEGIN
    CREATE TABLE categories (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(120) NOT NULL UNIQUE,
        slug NVARCHAR(140) NOT NULL UNIQUE,
        createdAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        updatedAt DATETIME2 NOT NULL DEFAULT GETDATE()
    );
END
GO

-- Create courses table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[courses]') AND type in (N'U'))
BEGIN
    CREATE TABLE courses (
        id INT IDENTITY(1,1) PRIMARY KEY,
        title NVARCHAR(200) NOT NULL,
        description NVARCHAR(MAX) NOT NULL,
        status NVARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
        instructorId INT NOT NULL,
        categoryId INT NULL,
        createdAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        updatedAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        FOREIGN KEY (instructorId) REFERENCES users(id),
        FOREIGN KEY (categoryId) REFERENCES categories(id)
    );
END
GO

-- Create lessons table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[lessons]') AND type in (N'U'))
BEGIN
    CREATE TABLE lessons (
        id INT IDENTITY(1,1) PRIMARY KEY,
        courseId INT NOT NULL,
        title NVARCHAR(180) NOT NULL,
        contentUrl NVARCHAR(500) NULL,
        [order] INT NOT NULL DEFAULT 1,
        createdAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        updatedAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        FOREIGN KEY (courseId) REFERENCES courses(id) ON DELETE CASCADE
    );
END
GO

-- Create enrollments table (junction table for many-to-many relationship)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[enrollments]') AND type in (N'U'))
BEGIN
    CREATE TABLE enrollments (
        id INT IDENTITY(1,1) PRIMARY KEY,
        userId INT NOT NULL,
        courseId INT NOT NULL,
        enrolledAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        createdAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        updatedAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        FOREIGN KEY (userId) REFERENCES users(id),
        FOREIGN KEY (courseId) REFERENCES courses(id),
        CONSTRAINT UQ_Enrollment UNIQUE (userId, courseId)
    );
END
GO

-- Create progress table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[progress]') AND type in (N'U'))
BEGIN
    CREATE TABLE progress (
        id INT IDENTITY(1,1) PRIMARY KEY,
        userId INT NOT NULL,
        courseId INT NOT NULL,
        lessonId INT NOT NULL,
        completed BIT NOT NULL DEFAULT 0,
        completedAt DATETIME2 NULL,
        createdAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        updatedAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        FOREIGN KEY (userId) REFERENCES users(id),
        FOREIGN KEY (courseId) REFERENCES courses(id),
        FOREIGN KEY (lessonId) REFERENCES lessons(id),
        CONSTRAINT UQ_Progress UNIQUE (userId, lessonId)
    );
END
GO

-- Create reviews table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[reviews]') AND type in (N'U'))
BEGIN
    CREATE TABLE reviews (
        id INT IDENTITY(1,1) PRIMARY KEY,
        userId INT NOT NULL,
        courseId INT NOT NULL,
        rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
        comment NVARCHAR(MAX) NULL,
        createdAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        updatedAt DATETIME2 NOT NULL DEFAULT GETDATE(),
        FOREIGN KEY (userId) REFERENCES users(id),
        FOREIGN KEY (courseId) REFERENCES courses(id),
        CONSTRAINT UQ_Review UNIQUE (userId, courseId)
    );
END
GO

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS IDX_Course_Instructor ON courses(instructorId);
CREATE INDEX IF NOT EXISTS IDX_Course_Category ON courses(categoryId);
CREATE INDEX IF NOT EXISTS IDX_Lesson_Course ON lessons(courseId);
CREATE INDEX IF NOT EXISTS IDX_Enrollment_User ON enrollments(userId);
CREATE INDEX IF NOT EXISTS IDX_Enrollment_Course ON enrollments(courseId);
CREATE INDEX IF NOT EXISTS IDX_Progress_User ON progress(userId);
CREATE INDEX IF NOT EXISTS IDX_Progress_Course ON progress(courseId);
CREATE INDEX IF NOT EXISTS IDX_Progress_Lesson ON progress(lessonId);
CREATE INDEX IF NOT EXISTS IDX_Review_User ON reviews(userId);
CREATE INDEX IF NOT EXISTS IDX_Review_Course ON reviews(courseId);
GO
