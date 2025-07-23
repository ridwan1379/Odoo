from odoo import fields, models


class ProjectTemplateCreateWizard(models.TransientModel):
    _inherit = 'project.template.create.wizard'

    allow_timesheets = fields.Boolean(default=True)

    def _create_project_vals(self):
        return {**super()._create_project_vals(), 'allow_timesheets': self.allow_timesheets}
