import { Builder } from "@html_builder/builder";
import { CORE_PLUGINS } from "@html_builder/core/core_plugins";
import { removePlugins } from "@html_builder/utils/utils";
import { Component } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { DYNAMIC_PLACEHOLDER_PLUGINS } from "@html_editor/backend/plugin_sets";
import { MassMailingColorPlugin } from "./plugins/color_plugin";

export class MassMailingBuilder extends Component {
    static template = "mass_mailing.MassMailingBuilder";
    static components = { Builder };
    static props = {
        builderProps: { type: Object },
    };

    get builderProps() {
        const builderProps = Object.assign({}, this.props.builderProps);
        const massMailingPlugins = new Set([
            ...registry.category("builder-plugins").getAll(),
            // TODO EGGMAIL: use this registry for mass_mailing exclusive plugins
            ...registry.category("mass_mailing-plugins").getAll(),
            MassMailingColorPlugin,
        ]);
        // TODO EGGMAIL: copied from website, check if something needs to be changed here
        const pluginsToRemove = [
            "BuilderFontPlugin", // Makes call to Google API (can't be used for emails)
            "SavePlugin",
            "SaveSnippetPlugin",
            "AnchorPlugin",
            "ColorPlugin",
            "EmbeddedFilePlugin",
            "FilePlugin",
            "AddDocumentsAttachmentPlugin",
        ];
        const builderEditorPlugins = new Set(removePlugins([...CORE_PLUGINS], pluginsToRemove));
        const optionalPlugins = new Set([
            ...(this.props.builderProps.config.dynamicPlaceholder
                ? removePlugins(
                      DYNAMIC_PLACEHOLDER_PLUGINS,
                      ["PromptPlugin"] // mass_mailing does not use the dependency banner plugin
                  )
                : []),
        ]);
        const Plugins = builderEditorPlugins.union(massMailingPlugins).union(optionalPlugins);
        builderProps.Plugins = Array.from(Plugins);
        return builderProps;
    }
}

registry.category("lazy_components").add("mass_mailing.MassMailingBuilder", MassMailingBuilder);
