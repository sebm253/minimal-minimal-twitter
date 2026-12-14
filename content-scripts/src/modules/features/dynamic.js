/**
 * Dynamic features that respond to Twitter's DOM updates:
 * - Writer mode
 * - Navigation buttons
 * - Timeline customizations
 * - View counts
 * Applied via MutationObserver on relevant DOM changes
 */

import {
  KeyCommunitiesButton,
  KeyHideViewCount,
  KeyListsButton,
  KeyRemoveTimelineTabs,
  KeyTopicsButton,
  KeyTrendsHomeTimeline,
  KeyWriterMode,
  KeyXPremiumButton,
  KeyNavigationButtonsLabels
} from "../../../../storage-keys";
import changeHideViewCounts from "../options/hideViewCount";
import { addCommunitiesButton, addListsButton, addTopicsButton, addXPremiumButton, changeNavigationButtonsLabels } from "../options/navigation";
import { changeTimelineTabs, changeTrendsHomeTimeline } from "../options/timeline";
import { changeWriterMode } from "../options/writerMode";
import hideRightSidebar from "../utilities/hideRightSidebar";
import { updateLeftSidebarPositioning } from "../utilities/leftSidebarPosition";
import { addSmallerSearchBarStyle } from "../utilities/other-styles";
import { getStorage } from "../utilities/storage";
import throttle from "../utilities/throttle";

export const dynamicFeatures = {
  general: async () => {
    const data = await getStorage([KeyHideViewCount]);

    changeHideViewCounts(data[KeyHideViewCount]);
    hideRightSidebar();
    addSmallerSearchBarStyle();
    updateLeftSidebarPositioning();
  },
  navigation: (data) => {
    changeNavigationButtonsLabels(data[KeyNavigationButtonsLabels]);
  },
  sidebarButtons: async () => {
    const data = await getStorage([KeyListsButton, KeyCommunitiesButton, KeyTopicsButton, KeyXPremiumButton]);

    if (!data) return;

    if (data[KeyListsButton] === "on") addListsButton();
    if (data[KeyCommunitiesButton] === "on") addCommunitiesButton();
    if (data[KeyTopicsButton] === "on") addTopicsButton();
    if (data[KeyXPremiumButton] === "on") addXPremiumButton();
  },
  writerMode: async (data) => {
    if (data[KeyWriterMode] === "on") {
      changeWriterMode(data[KeyWriterMode]);
    } else {
      changeTimelineTabs(data[KeyRemoveTimelineTabs], data[KeyWriterMode]);
      changeTrendsHomeTimeline(data[KeyTrendsHomeTimeline], data[KeyWriterMode]);
    }
  },
};

export const runDynamicFeatures = throttle(async () => {
  const data = await getStorage([KeyWriterMode, KeyTrendsHomeTimeline, KeyRemoveTimelineTabs, KeyNavigationButtonsLabels]);

  if (data) {
    dynamicFeatures.general();
    await dynamicFeatures.sidebarButtons();
    await dynamicFeatures.writerMode(data);
    dynamicFeatures.navigation(data);
  }
}, 50);
