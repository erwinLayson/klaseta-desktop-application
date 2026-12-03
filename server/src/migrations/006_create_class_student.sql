CREATE TABLE IF NOT EXISTS class_student (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    class_id BIGINT NOT NULL,
    school_year VARCHAR(50),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE KEY uq_class_student (student_id, class_id, school_year),

    CONSTRAINT fk_class_student_student_id
    FOREIGN KEY (student_id) REFERENCES students (id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,

    CONSTRAINT fk_class_student_class_id
    FOREIGN KEY (class_id) REFERENCES classrooms (id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);
