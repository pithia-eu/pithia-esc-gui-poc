import {
    setupDialog,
} from "/static/utils/dialogs.js";

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("dialog.member-dialog").forEach(dialog => {
        const dialogId = dialog.id;
        setupDialog(
            dialog,
            document.querySelectorAll(`button[data-dialog-id="${dialogId}"]`),
            dialog.querySelector(`.btn-close`)
        );
    });
})