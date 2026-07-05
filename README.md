# KIO Login Home Alert

## Overview

**KIO Login Home Alert** is an Odoo 17 backend module that displays a modern alert banner on the Apps/Home screen immediately after a user logs in.

The alert dynamically retrieves overdue customer invoice information from the Accounting module and presents a summary including:

* Number of overdue customers
* Total outstanding due amount
* Company currency symbol
* Direct navigation to Customer Invoices

The module is lightweight, responsive, and integrates seamlessly with the Odoo Web Client.

---

# Features

* Displays an alert automatically after user login.
* Shows the alert only when overdue customer invoices exist.
* Retrieves data dynamically from the Accounting module.
* Uses the company's configured currency.
* Calculates:

  * Total overdue customers
  * Total outstanding amount
* Modern responsive UI.
* Close button to dismiss the alert.
* "View Details" button to open Customer Invoices.
* Supports multi-company environments.
* Compatible with Odoo 17.

---

# Dependencies

* web
* account

---

# Installation

1. Copy the module into your custom addons directory.

2. Update the Apps List.

3. Install **KIO Login Home Alert**.

or

```bash
./odoo-bin -u kio_login_home_alert -d your_database
```

After installation perform a hard refresh:

```
Ctrl + Shift + R
```

---

# How It Works

When a user opens Odoo:

1. The JavaScript service waits until the Apps/Home screen is loaded.
2. A backend RPC call is executed:

```python
res.users.get_login_home_alert_data()
```

3. The backend searches for all overdue customer invoices.

Conditions:

* Customer Invoice
* Posted
* Not Paid or Partially Paid
* Due Date < Today
* Residual Amount > 0

4. The backend returns:

* Customer count
* Total due amount
* Currency information
* Company information
* Accounting action ID
* Accounting menu ID

5. The frontend renders a notification banner.

---

# Invoice Search Criteria

The module searches invoices using the following conditions:

```python
[
    ("move_type", "=", "out_invoice"),
    ("state", "=", "posted"),
    ("payment_state", "in", ["not_paid", "partial"]),
    ("invoice_date_due", "<", today),
    ("amount_residual", ">", 0),
    ("company_id", "=", company.id),
]
```

---

# Banner Information

The alert displays:

* Alert Title
* Number of overdue customers
* Outstanding amount
* Currency symbol
* View Details button
* Close button

Example:

```
Overdue Payment

There are 12 overdue customers.

Total Due $18,750.00
```

---

# Currency

The currency is retrieved dynamically from:

```python
self.env.company.currency_id
```

Supported automatically:

* USD
* EUR
* BDT
* GBP
* Any configured company currency

---

# View Details

Clicking **View Details** opens the Customer Invoice list in the Accounting module.

The navigation uses:

* Accounting Action ID
* Accounting Menu ID

Both IDs are resolved automatically from XML IDs.

---

# Backend Method

Main backend method:

```python
get_login_home_alert_data()
```

Responsibilities:

* Search overdue invoices
* Count customers
* Calculate total due
* Resolve Accounting action
* Resolve Accounting menu
* Return data to the frontend

---

# Frontend

The frontend consists of:

### JavaScript

```
static/src/js/home_alert.js
```

Responsibilities:

* Calls backend RPC
* Formats currency
* Creates alert banner
* Handles close action
* Opens Customer Invoice page

### SCSS

```
static/src/scss/home_alert.scss
```

Responsibilities:

* Banner layout
* Responsive design
* Typography
* Colors
* Icons
* Buttons
* Hover effects

---

# Returned JSON Structure

Example:

```json
{
    "show": true,
    "title": "Overdue Payment",
    "customer_count": 8,
    "total_due": 15750.00,
    "currency_symbol": "$",
    "currency_position": "before",
    "company_id": 1,
    "invoice_action_id": 331,
    "invoice_menu_id": 248
}
```

---

# File Structure

```
kio_login_home_alert/
│
├── __manifest__.py
├── __init__.py
│
├── models/
│   ├── __init__.py
│   └── res_users.py
│
└── static/
    └── src/
        ├── js/
        │   └── home_alert.js
        │
        └── scss/
            └── home_alert.scss
```

---

# Compatibility

* Odoo 17 Community
* Odoo 17 Enterprise

---

# License

LGPL-3

---

# Author

**Kendroo Technologies**
