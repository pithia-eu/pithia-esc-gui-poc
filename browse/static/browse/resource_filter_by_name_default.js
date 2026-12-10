import {
    isStringMatchingSearchConditions,
} from "/static/browse/resource_filter_by_name_setup.js";

const searchInput = document.querySelector("#resource-name-search");
const searchableList = document.querySelector(".list-group-searchable");
const searchableListItemText = Array.from(searchableList.children).reduce(
    (accumulator, currentValue) => {
        accumulator[currentValue.id] = currentValue.textContent.trim();
        return accumulator;
    },
    {}
);
const searchableListClone = searchableList.cloneNode(true);

const resourceListCount = document.querySelector("#resource-list-count");
const typeReadable = JSON.parse(document.querySelector("#type-readable").textContent);
const typePluralReadable = JSON.parse(document.querySelector("#type-plural-readable").textContent);

export function filterResourceList(
    searchInput,
    searchableList,
    searchableListClone,
    searchableListItemText,
    resourceCountElement,
    typeReadable,
    typePluralReadable) {
    const searchInputValue = searchInput.value.trim();
    if (!searchInputValue) {
        updateResourceCount(resourceCountElement, searchableListClone.childElementCount, typeReadable, typePluralReadable, true);
        return searchableList.replaceChildren(...searchableListClone.cloneNode(true).children);
    }
    const searchInputValueSplit = searchInputValue.split(/\s/);
    const fragment = new DocumentFragment();
    for (const property in searchableListItemText) {
        const listItemText = searchableListItemText[property];
        if (!isStringMatchingSearchConditions(
            listItemText,
            searchInputValueSplit
        )) {
            continue;
        }
        const listItem = searchableListClone.querySelector(`#${property}`);
        try {
            fragment.append(listItem.cloneNode(true));
        } catch (error) {
            console.error(error);
        }
    }
    updateResourceCount(resourceCountElement, fragment.childElementCount, typeReadable, typePluralReadable, true);
    return searchableList.replaceChildren(fragment);

    function updateResourceCount(resourceCountElement, numResourceCount, typeReadable, typePluralReadable, reset = false) {
        const resourceCountText = `${numResourceCount} ${(numResourceCount === 1) ? typeReadable : typePluralReadable}`;
        if (reset) {
            return resourceCountElement.textContent = resourceCountText;
        }
        return resourceCountElement.textContent = `Found ${resourceCountText}`;
    }
}

searchInput.addEventListener("input", () => {
    filterResourceList(
        searchInput,
        searchableList,
        searchableListClone,
        searchableListItemText,
        resourceListCount,
        typeReadable,
        typePluralReadable
    );
});

window.addEventListener("load", () => {
    filterResourceList(
        searchInput,
        searchableList,
        searchableListClone,
        searchableListItemText,
        resourceListCount,
        typeReadable,
        typePluralReadable
    );
});