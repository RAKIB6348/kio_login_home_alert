# -*- coding: utf-8 -*-
{
    'name': 'KIO Login Home Alert',
    'version': '17.0.1.0.0',
    'category': 'Tools',
    'summary': 'Show custom alert banner on Odoo home screen after user login',
    'description': """
KIO Login Home Alert
====================
Shows a modern overdue/payment alert banner on the Odoo Apps/Home menu after login.
    """,
    'author': 'Kendroo',
    'website': '',
    'license': 'LGPL-3',
    'depends': ['web', "account"],
    'assets': {
        'web.assets_backend': [
            'kio_login_home_alert/static/src/js/home_alert.js',
            'kio_login_home_alert/static/src/scss/home_alert.scss',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
}
