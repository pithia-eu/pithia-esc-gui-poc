export const isStringMatchingSearchConditions = (str, searchInputValueParts) => {
    return searchInputValueParts.every(part =>
        normaliseString(str)
        .toLowerCase()
        .includes(normaliseString(part).toLowerCase())
    )

    function normaliseString(str) {
        return _.deburr(str);
    }
}