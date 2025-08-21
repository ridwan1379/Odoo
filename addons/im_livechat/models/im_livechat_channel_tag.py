# Part of Odoo. See LICENSE file for full copyright and licensing details.

from odoo import fields, models, api, Command


class Im_LivechatChannelTag(models.Model):
    """Tags for Live Chat users."""

    _name = "im_livechat.channel.tag"
    _description = "Live Chat Channel Tags"
    _order = "name"

    name = fields.Char("Name", required=True)
    color = fields.Integer(string="Color label")
    discuss_channel_ids = fields.Many2many(
        "discuss.channel",
        "discuss_channel_livechat_channel_tag_rel",
        ondelete='cascade',
        string="Discuss Channels",
    )

    _name_unique = models.UniqueIndex("(name)")

    @api.ondelete(at_uninstall=False)
    def _unlink_sync_discuss_channel(self):
        for tag in self:
            tag.discuss_channel_ids.write({
                "livechat_channel_tag_ids": [Command.unlink(tag.id)],
            })
