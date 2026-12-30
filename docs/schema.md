
# Database Schema Plan

The following is the proposed relational database
schema for the CIA Career Intelligence Platform.

```mermaid
erDiagram
    USERS {
        int user_id PK
        string name
        string email UK
        string password_hash
        datetime created_at
    }

    COMPANIES {
        int company_id PK
        string name
        string location
        string website
    }

    JOBS {
        int job_id PK
        int company_id FK
        string title
        string description
        string location
        string job_type
    }

    SKILLS {
        int skill_id PK
        string skill_name UK
    }

    USER_SKILLS {
        int user_id PK, FK
        int skill_id PK, FK
        string proficiency
    }

    JOB_SKILLS {
        int job_id PK, FK
        int skill_id PK, FK
    }

    MATCHES {
        int match_id PK
        int user_id FK
        int job_id FK
        float match_score
        datetime created_at
    }

    COMPANIES ||--o{ JOBS : posts
    USERS ||--o{ USER_SKILLS : has
    SKILLS ||--o{ USER_SKILLS : belongs_to
    JOBS ||--o{ JOB_SKILLS : requires
    SKILLS ||--o{ JOB_SKILLS : required_by
    USERS ||--o{ MATCHES : receives
    JOBS ||--o{ MATCHES : matched_to
```

## Database

Proposed database: PostgreSQL.

This schema is a preliminary design and will be
refined during backend development.
