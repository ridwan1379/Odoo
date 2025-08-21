# Part of Odoo. See LICENSE file for full copyright and licensing details.

from odoo import http, _
from odoo.http import request

WEBHOOK_TYPE = {
    'undeliverable',
    'delivered'
}


class SnailmailWebhookController(http.Controller):
    @http.route('/webhook/snailmail/1/<string:event_type>', type='http', auth='public', save_session=False, csrf=False)
    def snailmail_webhook(self, event_type):
        """ Forward webhook notifications sent by Pingen to connected accounts' webhook. """

        event = request.httprequest.json or {}
        if not event or event_type not in WEBHOOK_TYPE:
            return
        pingen_letter_id = event.get('letter_id')
        letter_status = event.get('status')
        letter = request.env['snailmail.letter'].sudo().search([('document_id', '=', pingen_letter_id)], limit=1)

        if not letter:
            return

        letter.state = letter_status
        if letter_status == 'undeliverable':
            msg = 'The letter was unable to be delivered'
        if letter_status == 'delivered':
            msg = 'The letter is delivered successfully'

        model_name, record_id = letter.reference.split(',')
        record = self.env[model_name].browse(int(record_id))
        if record:
            record.sudo().message_post(
                body=_(msg),
                message_type='snailmail',
                subtype_xmlid='mail.mt_note',
                author_id=self.env.ref('base.partner_root').id
            )
        return request.make_json_response('[accepted]')
