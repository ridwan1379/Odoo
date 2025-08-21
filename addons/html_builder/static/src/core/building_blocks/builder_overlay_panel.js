import { Component, useState, onWillStart } from "@odoo/owl";
import { BuilderComponent } from "./builder_component";
import { BuilderRow } from "./builder_row";

import {
    basicContainerBuilderComponentProps,
    useBuilderComponent,
} from "../utils";

export class BuilderOverlayPanel extends Component {
    static template = "html_builder.BuilderOverlayPanel";
    static components = { BuilderComponent, BuilderRow };
    static props = {
        ...basicContainerBuilderComponentProps,
        icon: { type: String, optional: false },
        label: { type: String, optional: false },
        class: { type: String, option: true },
        slots: { type: Object, optional: true },
        withRow: { type: Object, optional: true },
    }
    static defaultProps= {
        class: "",
        withRow: true,
    };
    
    setup() {
        useBuilderComponent();
        this.state = useState({
            overlayVisible: false,
            top: 0,
        });
        onWillStart(() => {
            this.state.top = document.querySelector("div.o-tab-content").getBoundingClientRect().top + 1;
        });
    }

    openOverlay() {
        this.state.overlayVisible = true;
    }

    closeOverlay() {
        this.state.overlayVisible = false;
    }

    onBackdropClick(ev) {
        if (ev.target === ev.currentTarget) {
            this.closeOverlay();
        }
    }
}