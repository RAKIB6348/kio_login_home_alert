# -*- coding: utf-8 -*-

from odoo import api, fields, models


class ResUsers(models.Model):
    _inherit = "res.users"

    @api.model
    def get_login_home_alert_data(self):
        today = fields.Date.today()
        company = self.env.company
        currency = company.currency_id

        invoices = self.env["account.move"].search([
            ("move_type", "=", "out_invoice"),
            ("state", "=", "posted"),
            ("payment_state", "in", ["not_paid", "partial"]),
            ("invoice_date_due", "<", today),
            ("amount_residual", ">", 0),
            ("company_id", "=", company.id),
        ])

        if not invoices:
            return {"show": False}

        customer_count = len(invoices.mapped("partner_id"))
        total_due = sum(invoices.mapped("amount_residual"))
        action = self.env.ref("account.action_move_out_invoice_type", raise_if_not_found=False)
        menu = self.env.ref("account.menu_finance_receivables", raise_if_not_found=False)

        return {
            "show": True,
            "title": "Overdue Payment",
            "customer_count": customer_count,
            "total_due": total_due,
            "currency_symbol": currency.symbol or "",
            "currency_position": currency.position or "before",
            "today": today.strftime("%Y-%m-%d"),
            "company_id": company.id,
            # XML-ID lookup helpers are private in Odoo 17 and cannot be called
            # safely from JS RPC, so expose the resolved IDs through this public method.
            "invoice_action_id": action.id if action else False,
            "invoice_menu_id": menu.id if menu else False,
        }
