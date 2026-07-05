/** @odoo-module **/

import { registry } from "@web/core/registry";
import { browser } from "@web/core/browser/browser";

const KioLoginHomeAlert = {
    dependencies: ["orm"],

    start(env, { orm }) {
        let inserted = false;

        const formatCurrency = (amount, symbol, position) => {
            const value = Number(amount || 0).toLocaleString("en-BD", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            });

            return position === "after" ? `${value} ${symbol}` : `${symbol}${value}`;
        };

        const renderAlert = async () => {
            if (inserted || document.querySelector(".kio-home-alert")) {
                return;
            }

            const homeMenu = document.querySelector(".o_home_menu");
            if (!homeMenu) {
                setTimeout(renderAlert, 300);
                return;
            }

            const data = await orm.call("res.users", "get_login_home_alert_data", []);

            if (!data.show) {
                return;
            }

            inserted = true;

            const alertBox = document.createElement("div");
            alertBox.className = "kio-home-alert kio-home-alert-danger";
            alertBox.setAttribute("role", "alert");

            alertBox.innerHTML = `
                <div class="kio-alert-icon">
                    <i class="fa fa-exclamation-circle" aria-hidden="true"></i>
                </div>

                <div class="kio-alert-content">
                    <div class="kio-alert-title">${data.title}</div>

                    <div class="kio-alert-message">
                        There are <strong>${data.customer_count}</strong> overdue customers.
                        Total Due <strong>${formatCurrency(
                            data.total_due,
                            data.currency_symbol,
                            data.currency_position
                        )}</strong>.
                    </div>

                    <button type="button" class="kio-alert-action">
                        View Details
                        <i class="fa fa-arrow-right" aria-hidden="true"></i>
                    </button>
                </div>

                <button type="button" class="kio-alert-close" aria-label="Close">
                    <i class="fa fa-times" aria-hidden="true"></i>
                </button>
            `;

            homeMenu.prepend(alertBox);

            alertBox.querySelector(".kio-alert-close").addEventListener("click", () => {
                alertBox.remove();
            });

            alertBox.querySelector(".kio-alert-action").addEventListener("click", () => {
                const actionId = data.invoice_action_id || "account.action_move_out_invoice_type";
                const menuId = data.invoice_menu_id || "";

                browser.location.href =
                    `/web#action=${actionId}` +
                    `&model=account.move` +
                    `&view_type=list` +
                    `&cids=${data.company_id || 1}` +
                    (menuId ? `&menu_id=${menuId}` : "");
            });
        };

        setTimeout(renderAlert, 500);
    },
};

registry.category("services").add("kio_login_home_alert", KioLoginHomeAlert);