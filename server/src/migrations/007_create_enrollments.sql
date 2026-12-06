CREATE TABLE IF NOT EXISTS enrollments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    academic_year VARCHAR(50) NOT NULL,
    grade_level VARCHAR(50),
    section VARCHAR(100),
    status ENUM("active", "inactive") NOT NULL DEFAULT "active",
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,

    UNIQUE KEY uq_enrollments_student_year (student_id, academic_year),

    CONSTRAINT fk_enrollments_student_id
    FOREIGN KEY (student_id) REFERENCES students (id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);
