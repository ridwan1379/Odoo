# Part of Odoo. See LICENSE file for full copyright and licensing details.

from odoo import models, api


class L10n_ArArcaResponsibilityType(models.Model):
    _name = 'l10n_ar.arca.responsibility.type'
    _inherit = ['l10n_ar.arca.responsibility.type', 'pos.load.mixin']

    @api.model
    def _load_pos_data_fields(self, config):
        return ['name']
