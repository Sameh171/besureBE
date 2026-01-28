src/
│
├─ database/                    # Everything related to DB is centralized
│   ├─ connections/
│   │   └─ mongo-connection.ts  # MongoDB connection config
│   │
│   ├─ schemas/                 # All MongoDB schemas (Entities)
│   │   ├─ user.schema.ts
│   │   ├─ engineer.schema.ts
│   │   ├─ property.schema.ts
│   │   ├─ inspection-request.schema.ts
│   │   ├─ service-item.schema.ts
│   │   ├─ order.schema.ts
│   │   └─ order-item.schema.ts
│   │
│   ├─ providers/               # Database providers for injection
│   │   └─ database.providers.ts
│   │
│   └─ database.module.ts       # Central DB module (exports all providers)
│
├─ modules/                     # Functional modules of the app
│   ├─ auth/                    # Login, Registration, JWT
│   ├─ users/                   # User management
│   ├─ engineers/               # Engineer management & assignment
│   ├─ properties/              # Property management
│   ├─ services/                # Admin-added services / inspection templates
│   │   └─ inspection-requests/ # The inspection request templates
│   ├─ orders/                  # User orders of inspections
│   ├─ inspections/             # Engineer inspection reports
│   ├─ notifications/           # Email / SMS notifications
│   └─ reports/                 # Reports on inspections, properties, orders
│
├─ common/                      # Shared utilities, interceptors, guards, filters
│   ├─ dto/
│   ├─ guards/
│   ├─ interceptors/
│   └─ filters/
│
├─ config/                      # App configuration, environment variables
├─ main.ts                       # Application entry point
└─ app.module.ts                 # Root module importing all other modules