import { useService } from "@web/core/utils/hooks";
<<<<<<< f283e0c331a78036ed64c40dfdd68b1142fdf884
import { Component } from "@odoo/owl";
||||||| cf849a18183cc15e7310d82d5d034b8a7b600c82
import { Component, onWillStart } from "@odoo/owl";
=======
import { rpc } from "@web/core/network/rpc";
import { Component, onWillStart } from "@odoo/owl";
>>>>>>> f3b22db45524cbabe6f5702692e4de0b14488cde
import { useOpenChat } from "@mail/core/web/open_chat_hook";

export class AvatarCardPopover extends Component {
    static template = "mail.AvatarCardPopover";

    static props = {
        id: { type: Number, required: true },
        close: { type: Function, required: true },
        model: {
            type: String,
            validate: (m) => ["res.users", "res.partner"].includes(m),
            optional: true,
        },
    };
    static defaultProps = {
        model: "res.users",
    };

    setup() {
        this.actionService = useService("action");
<<<<<<< f283e0c331a78036ed64c40dfdd68b1142fdf884
        this.store = useService("mail.store");
||||||| cf849a18183cc15e7310d82d5d034b8a7b600c82
        this.orm = useService("orm");
=======
>>>>>>> f3b22db45524cbabe6f5702692e4de0b14488cde
        this.openChat = useOpenChat("res.users");
<<<<<<< f283e0c331a78036ed64c40dfdd68b1142fdf884
        this.store.fetchStoreData("avatar_card", { user_id: this.props.id });
||||||| cf849a18183cc15e7310d82d5d034b8a7b600c82
        onWillStart(async () => {
            [this.user] = await this.orm.read("res.users", [this.props.id], this.fieldNames);
        });
=======
        onWillStart(async () => {
            this.user = await rpc("/discuss/avatar_card", {
                user_id: this.props.model === "res.users" ? this.props.id : false,
                partner_id: this.props.model === "res.partner" ? this.props.id : false,
                fields: this.fieldNames,
            });
            if (!this.user) {
                this.props.close();
            }
        });
>>>>>>> f3b22db45524cbabe6f5702692e4de0b14488cde
    }

    get user() {
        return this.store["res.users"].get(this.props.id);
    }

    get name() {
        return this.user?.name;
    }

    get email() {
        return this.user?.email;
    }

    get phone() {
        return this.user?.phone;
    }

    get showViewProfileBtn() {
        return this.user;
    }

    get hasFooter() {
        return false;
    }

    async getProfileAction() {
        if (!this.user?.partner_id) {
            return this.user?.partner_id;
        }
        return {
<<<<<<< f283e0c331a78036ed64c40dfdd68b1142fdf884
            res_id: this.user.partner_id,
||||||| cf849a18183cc15e7310d82d5d034b8a7b600c82
            res_id: this.user.partner_id[0],
=======
            res_id: this.props.model === "res.partner" ? this.props.id : this.user.partner_id[0],
>>>>>>> f3b22db45524cbabe6f5702692e4de0b14488cde
            res_model: "res.partner",
            type: "ir.actions.act_window",
            views: [[false, "form"]],
        };
    }

    get userId() {
        return this.user?.id;
    }

    onSendClick() {
        this.openChat(this.userId);
        this.props.close();
    }

    async onClickViewProfile(newWindow) {
        const action = await this.getProfileAction();
        if (!action) {
            return;
        }
        this.actionService.doAction(action, { newWindow });
    }
}
