import { Component, onWillStart, useEffect, useState } from "@odoo/owl";

import { useAutofocus, useService } from "@web/core/utils/hooks";
import { useSequential } from "@mail/utils/common/hooks";
import { shallowEqual } from "@web/core/utils/objects";
import { useDebounced } from "@web/core/utils/timing";
import { escapeRegExp } from "@web/core/utils/strings";

export class ChannelTagEdit extends Component {
    static components = {};
    static props = ["thread", "autofocus?", "close?", "selectedTags?"];
    static template = "im_livechat.ChannelTagEdit";

    setup() {
        super.setup();
        this.orm = useService("orm");
        this.store = useService("mail.store");
        this.inputRef = useAutofocus();
        this.sequential = useSequential();
        this.state = useState({
            selectableTags: [],
            selectedTags: [...(this.props.selectedTags || [])],
            searchStr: "",
        });
        this.debouncedFetchChannelTags = useDebounced(this.fetchChannelTags.bind(this), 250);
        onWillStart(() => {
            this.fetchChannelTags();
        });
        useEffect(
            () => {
                this.debouncedFetchChannelTags();
            },
            () => [this.state.searchStr]
        );
    }

    get allSelectableTagNames() {
        return this.state.selectableTags.map((tag) => tag.name);
    }

    get allSelectedTagNames() {
        return this.state.selectedTags.map((tag) => tag.name);
    }

    toggleSelectedTag(tag) {
        if (tag.in(this.state.selectedTags)) {
            const index = this.state.selectedTags.indexOf(tag);
            if (index !== -1) {
                this.state.selectedTags.splice(index, 1);
            }
            return;
        }
        this.state.selectedTags.push(tag);
    }

    async fetchChannelTags() {
        const results = await this.sequential(() =>
            this.orm.searchRead(
                "im_livechat.channel.tag",
                [["name", "ilike", this.state.searchStr]],
                ["id", "name"],
                { limit: 30 }
            )
        );
        if (!results) {
            return;
        }
        const result = this.store["im_livechat.channel.tag"].insert(results);
        this.state.selectableTags = result;
    }

    onKeydownSearchInput(ev) {
        if (ev.key === "Enter") {
            ev.preventDefault();
            this.onClickCreateToggle();
        }
    }

    onClickFooterSelectedTag(tag) {
        const index = this.state.selectedTags.indexOf(tag);
        this.state.selectedTags.splice(index, 1);
    }

    async onClickCreateToggle() {
        const tagName = this.state.searchStr.trim();
        const existingSelectableTag = this.state.selectableTags.find((tag) => tag.name === tagName);
        if (existingSelectableTag) {
            this.toggleSelectedTag(existingSelectableTag);
            return;
        }
        const existingSelectedTag = this.state.selectedTags.find((tag) => tag.name === tagName);
        if (existingSelectedTag) {
            this.toggleSelectedTag(existingSelectedTag);
            return;
        }
        const [tagId] = await this.orm.create("im_livechat.channel.tag", [
            { name: escapeRegExp(tagName) },
        ]);
        const newTag = this.store["im_livechat.channel.tag"].insert({ id: tagId, name: tagName });
        this.state.selectableTags.push(newTag);
        this.state.selectedTags.push(newTag);
    }

    async onClickSave() {
        const selectedTagIds = this.state.selectedTags.map((tag) => tag.id).sort();
        const currentTagIds = this.props.thread.livechat_channel_tag_ids
            .map((tag) => tag.id)
            .sort();
        if (shallowEqual(selectedTagIds, currentTagIds)) {
            this.props.close();
            return;
        }
        await this.orm.write("discuss.channel", [this.props.thread.id], {
            livechat_channel_tag_ids: selectedTagIds.length ? selectedTagIds : false,
        });
        this.props.close();
    }
}
