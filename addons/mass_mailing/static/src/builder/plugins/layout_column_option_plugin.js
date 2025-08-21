import { Plugin } from "@html_editor/plugin";
import { registry } from "@web/core/registry";

export class MassMailingLayoutColumnOptionPlugin extends Plugin {
    static id = "mass_mailing.ColumnOptionPlugin";
    resources = {
        layout_column_resolution_modifier_overrides: () => "-md",
    };
}

registry
    .category("mass_mailing-plugins")
    .add(MassMailingLayoutColumnOptionPlugin.id, MassMailingLayoutColumnOptionPlugin);
