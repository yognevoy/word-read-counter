browser.contextMenus.create({
  id: "count-selection",
  title: "Count words in selection",
  contexts: ["selection"]
});

browser.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "count-selection") {
    browser.action.openPopup();
  }
});
