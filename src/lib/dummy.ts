import type { DatabaseItemProps } from "@/components/DatabaseItem";

export const databases: DatabaseItemProps[] = [
  {
    name: "ecommerce_prod",
    description: "Core production database handling storefronts, customer accounts, and order fulfillment.",
    modified: "2 minutes ago",
    tables: [
      { name: "users", numFields: 14, numRows: 128450 },
      { name: "products", numFields: 22, numRows: 8430 },
      { name: "orders", numFields: 18, numRows: 542190 },
      { name: "order_items", numFields: 7, numRows: 1490210 },
      { name: "payments", numFields: 12, numRows: 539800 }
    ]
  },
  {
    name: "analytics_warehouse",
    description: "Read-only analytical data warehouse aggregating clickstream events and daily KPIs.",
    modified: "4 hours ago",
    tables: [
      { name: "page_views", numFields: 16, numRows: 45200000 },
      { name: "user_sessions", numFields: 11, numRows: 9840000 },
      { name: "daily_revenue_summary", numFields: 9, numRows: 1460 },
      { name: "conversion_funnels", numFields: 8, numRows: 420 }
    ]
  },
  {
    name: "hr_internal",
    description: "Employee directory, payroll schedules, and departmental time-off tracking.",
    modified: "3 days ago",
    tables: [
      { name: "employees", numFields: 25, numRows: 642 },
      { name: "departments", numFields: 6, numRows: 18 },
      { name: "leave_requests", numFields: 10, numRows: 4310 },
      { name: "payroll_runs", numFields: 15, numRows: 96 }
    ]
  },
  {
    name: "logistics_fleet",
    description: "Real-time telemetry, delivery routes, and warehouse inventory tracking.",
    modified: "Just now",
    tables: [
      { name: "vehicles", numFields: 19, numRows: 315 },
      { name: "shipments", numFields: 21, numRows: 89400 },
      { name: "warehouses", numFields: 13, numRows: 12 },
      { name: "gps_pings", numFields: 6, numRows: 18500000 }
    ]
  },
  {
    name: "staging_sandbox",
    description: "QA and integration testing environment populated with anonymized mock records.",
    modified: "2 weeks ago",
    tables: [
      { name: "test_users", numFields: 14, numRows: 500 },
      { name: "test_orders", numFields: 18, numRows: 1200 },
      { name: "feature_flags", numFields: 5, numRows: 48 }
    ]
  }
];
