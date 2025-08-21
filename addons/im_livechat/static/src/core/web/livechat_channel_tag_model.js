import { fields, Record } from "@mail/core/common/record";

export class LivechatChannelTag extends Record {
    static _name = "im_livechat.channel.tag";
    static id = "id";

    /** @type {number} */
    id;
    /** @type {string} */
    name;
    color;
    thread = fields.Many("Thread", {
        inverse: "livechat_channel_tag_ids",
    });
}
LivechatChannelTag.register();
