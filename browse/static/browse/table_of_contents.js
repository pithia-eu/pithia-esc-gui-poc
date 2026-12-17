function addHeadingsToTableOfContents(tableOfContentsElement) {
    clearPlaceholders(tableOfContentsElement);
    addTopLevelHeadings(tableOfContentsElement);
    addNestedHeadings();

    function clearPlaceholders(tableOfContentsElement) {
        tableOfContentsElement.innerHTML = "";
    }

    function createHeadingListItem(heading) {
        const result = document.createElement("LI");
        result.classList.add("list-group-item");
        result.classList.add("p-0");
        result.append(createHeadingLink(heading));
        return result;

        function createHeadingLink(heading) {
            const result = document.createElement("A");
            result.setAttribute("href", "#");
            if (heading.hasAttribute("id")) {
                result.setAttribute("href", `#${heading.id}`);
            }
            let headingTextContent = heading.childNodes[0].textContent;
            if (!headingTextContent.trim()) {
                headingTextContent = heading.textContent;
            }
            result.textContent = headingTextContent;
            result.classList.add("d-inline-block");
            result.classList.add("fs-sm");
            result.classList.add("link-body");
            result.classList.add("list-group-item-action");
            result.classList.add("w-100");
            result.classList.add("px-3");
            result.classList.add("py-2");
            const furtherInformationSectionDetailsElement = document.querySelector(
                "#further-information-section > details"
            );
            if (furtherInformationSectionDetailsElement.querySelector(`#${heading.id}`)) {
                result.addEventListener("click", () => {
                    furtherInformationSectionDetailsElement.setAttribute("open", "open");
                });
            }
            return result;
        }
    }

    function topLevelHeadingSelector() {
        return `
            .resource-detail-section:not(#further-information-section) h2:not(.exclude-from-toc),
            #further-information-section:has(section, table) h2
        `;
    }
    
    function addTopLevelHeadings(tableOfContentsElement) {
        const tocTopLevelHeadings = getTopLevelHeadings();
        
        tocTopLevelHeadings.forEach(heading => {
            tableOfContentsElement.appendChild(createHeadingListItem(heading));
        });

        function getTopLevelHeadings() {
            return Array.from(
                document.querySelectorAll(topLevelHeadingSelector())
            );
        }
    }
    
    function addNestedHeadings() {
        const allHeadings = getAllHeadings();
        allHeadings
            .filter(heading => heading.tagName.toLowerCase() === "h2")
            .map((h2Heading, i, array) => {
                // Headings in-between h2 headings are counted
                // as nested headings.
                const isLastH2Heading = i === array.length - 1;
                const nestedHeadings = allHeadings.slice(
                    allHeadings.indexOf(h2Heading),
                    (isLastH2Heading) ? undefined : allHeadings.indexOf(array[i + 1])
                );
                nestedHeadings.splice(0, 1);
                return {
                    heading: h2Heading,
                    nestedHeadingsList: createNestedHeadingList(nestedHeadings)
                };
            })
            .forEach(headingMapping => {
                const parentHeadingListItem = document.querySelector(
                    `a[href="#${headingMapping.heading.id}"]`
                ).parentElement;
                parentHeadingListItem.append(headingMapping.nestedHeadingsList);
            });

        function getAllHeadings() {
            return Array.from(document.querySelectorAll(
                `${topLevelHeadingSelector()}, .include-in-toc`
            ))
        }

        function createNestedHeadingList(nestedHeadings) {
            const result = document.createElement("UL");
            result.classList.add(
                "list-group",
                "list-group-flush",
                "p-0",
                "m-0"
            );
            nestedHeadings
                .map((heading) => createHeadingListItem(heading))
                .map((listItem, i) => enrichNestedHeadingListItem(listItem, i))
                .forEach((listItem) => {
                    result.append(listItem);
                });
            return result;
        }

        function enrichNestedHeadingListItem(nestedHeadingListItem, i) {
            const result = nestedHeadingListItem.cloneNode(true);
            if (i === 0) {
                result.classList.add("border-top");
            }
            result.querySelector("a").classList.remove("px-3");
            result.querySelector("a").classList.add("ps-4");
            result.querySelector("a").classList.add("pe-3");
            return result;
        }
    }
}

export function loadTableOfContents() {
    try {
        addHeadingsToTableOfContents(document.querySelector(".toc"));
    } catch (error) {
        console.error("Encountered an error whilst loading table of contents.", error);
    };
}
