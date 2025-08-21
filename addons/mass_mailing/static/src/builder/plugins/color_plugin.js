import { ColorPlugin } from "@html_builder/core/color_plugin";

export class MassMailingColorPlugin extends ColorPlugin {
    getPropsForColorSelector(type) {
        const props = { ...super.getPropsForColorSelector(type) };
        props.enabledTabs = ["solid", "custom"];
        return props;
    }
}
