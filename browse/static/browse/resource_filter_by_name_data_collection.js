import {
    disableScrollContainerForSection,
    enableScrollContainerForSection,
} from "/static/browse/data_collection_list.js";


const searchInput = document.querySelector("#resource-name-search");
const resourceListCount = document.querySelector("#resource-list-count");
const typeReadable = JSON.parse(document.querySelector("#type-readable").textContent);
const typePluralReadable = JSON.parse(document.querySelector("#type-plural-readable").textContent);

function getDataCollectionListSections() {
    return Array.from(document.querySelectorAll(".data-collection-list-section"));
}

function getListItemsFromAllSections() {
    return document.querySelectorAll(".data-collection-list-section li");
}

function getListItemsFromSection(section) {
    return Array.from(
        section.querySelectorAll(".data-collection-list-item")
    );
}

function getNumberOfVisibleListItems() {
    return Array.from(getListItemsFromAllSections())
            .filter(listItem => !listItem.classList.contains("d-none"))
            .length;
}

function syncResourceCount() {
    const resourceCountText = `${getNumberOfVisibleListItems()} ${(getNumberOfVisibleListItems() === 1) ? typeReadable : typePluralReadable}`;
    return resourceListCount.textContent = resourceCountText;
}

const isListItemMatchingSearchConditions = (listItem, searchInputValue) => {
    return splitSearchInputValueByWhitespace(searchInputValue).every(part =>
        listItem
            .querySelector("a")
            .textContent
            .toLowerCase()
            .includes(part)
    )

    function splitSearchInputValueByWhitespace(searchInputValue) {
        return searchInputValue.toLowerCase().split(/\s+/);
    }
}

function getSectionListItemsMatchingSearchConditions(section, searchInputValue) {
    return getListItemsFromSection(section).filter(listItem => isListItemMatchingSearchConditions(
        listItem,
        searchInputValue
    ));
}

function filterSectionListItems(section, searchInputValue) {
    const filteredListItems = getSectionListItemsMatchingSearchConditions(
        section,
        searchInputValue
    );
    filteredListItems.forEach(listItem => listItem.classList.remove("d-none"));
    const excludedListItems = getListItemsFromSection(section).filter(
        listItem => !filteredListItems.includes(listItem)
    );
    excludedListItems.forEach(listItem => listItem.classList.add("d-none"));
}

function filterDataCollectionListSections(searchInputValue) {
    for (const section of getDataCollectionListSections()) {
        filterSectionListItems(
            section,
            searchInputValue
        );
        if (getSectionListItemsMatchingSearchConditions(
                section,
                searchInputValue
            ).length === 0) {
            section.classList.add("d-none");
            continue;
        }
        section.classList.remove("d-none");
        disableScrollContainerForSection(section);
    }
    syncResourceCount();
}

function resetSearch() {
    getDataCollectionListSections().forEach(section => {
        enableScrollContainerForSection(section);
        section.classList.remove("d-none");
    });
    getListItemsFromAllSections().forEach(listItem => {
        listItem.classList.remove("d-none");
    });
    syncResourceCount();
}

searchInput.addEventListener("input", () => {
    const searchInputValue = searchInput.value;
    if (searchInputValue.trim() === "") {
        return resetSearch();
    }
    return filterDataCollectionListSections(searchInputValue);
});

window.addEventListener("load", () => {
    const searchInputValue = searchInput.value;
    if (searchInputValue.trim() !== "") {
        filterDataCollectionListSections(searchInputValue);
    }
});