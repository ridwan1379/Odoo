from odoo import fields, models


class ProjectTemplateCreateWizard(models.TransientModel):
    _inherit = 'project.template.create.wizard'

    partner_id = fields.Many2one("res.partner")
    allow_billable = fields.Boolean(related="template_id.allow_billable")

    def _get_template_whitelist_fields(self):
        res = super()._get_template_whitelist_fields()
        if self.allow_billable:
            res.append("partner_id")
        return res

    def _create_project_vals(self):
        return {'name': self.name}

    def action_create_project_from_so(self):
        self.ensure_one()
        project_vals = self._create_project_vals()
        if self.template_id:
            project = self.template_id.action_create_from_template(values=project_vals)
        else:
            project = self.env['project.project'].create(project_vals)
        return project.action_view_tasks()
