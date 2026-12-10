export const isStringMatchingSearchConditions = (str, searchInputValueParts) => {
    return searchInputValueParts.every(part =>
        removeDiacritics(str)
        .toLowerCase()
        .includes(removeDiacritics(part).toLowerCase())
    )

    function removeDiacritics(str) {
        return str
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, "");
    }
}