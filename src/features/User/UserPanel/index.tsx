'use client';

import { PropsWithChildren } from "react";
import { memo } from "react";
import PanelContent from "./PanelContent";

const UserPanel = memo<PropsWithChildren>(() => {

    return (
        <PanelContent />
    )
});

UserPanel.displayName = 'UserPanel';

export default UserPanel;