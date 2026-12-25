
/* =========================================================
   DILIP KUMAR SAH — ACADEMIC WEBSITE

   File: teaching.js

   PURPOSE:
   1. Store student learning resources
   2. Generate downloadable resource cards
   3. Search learning materials
   4. Filter materials by subject
   5. Filter materials by resource type
   ========================================================= */


(function () {

    "use strict";


    /* =============================================
       SECTION 1: STUDENT RESOURCE DATABASE
       ============================================= */

    // This array stores all downloadable teaching materials.
    // It is currently empty because no actual PDF files
    // have been uploaded yet.

    const resources = [

        /*
        =============================================
        EXAMPLE: HOW TO ADD A RESOURCE

        Once you have uploaded a real PDF file,
        remove the comment markers from this example
        and update the information accordingly.

        {
            id: "calculus-01",

            title: "Introduction to Limits and Continuity",

            subject: "Calculus",

            type: "Lecture Notes",

            description:
                "Lecture notes covering limits, continuity
                 and basic mathematical examples.",

            fileType: "PDF",

            file:
                "assets/documents/teaching/calculus/limits.pdf"
        }

        IMPORTANT:
        Keep the description string on one line in the
        actual resource object, or use a template literal.

        =============================================
        */

    ];



    /* =============================================
       SECTION 2: FIND HTML ELEMENTS
       ============================================= */

    // getElementById finds an HTML element
    // using its unique ID.

    const resourceList =
        document.getElementById("resource-list");

    const searchInput =
        document.getElementById("resource-search");

    const subjectFilter =
        document.getElementById("resource-subject");

    const typeFilter =
        document.getElementById("resource-type");

    const resourceCount =
        document.getElementById("resource-count");

    const clearButton =
        document.getElementById("clear-resource-filters");


    // Stop safely if this script is loaded on another page.

    if (
        !resourceList ||
        !searchInput ||
        !subjectFilter ||
        !typeFilter ||
        !resourceCount ||
        !clearButton
    ) {

        return;

    }



    /* =============================================
       SECTION 3: CREATE RESOURCE CARDS
       ============================================= */

    // This function receives a resource object
    // and creates an HTML card.

    function createResourceCard(resource) {


        // Create an article element.

        const card =
            document.createElement("article");

        card.className = "teaching-resource-card";



        // Create the file type label.

        const fileLabel =
            document.createElement("span");

        fileLabel.className = "resource-file-label";

        fileLabel.textContent =
            resource.fileType + " · " + resource.type;



        // Create the title.

        const title =
            document.createElement("h3");

        title.textContent = resource.title;



        // Create the mathematics subject label.

        const subject =
            document.createElement("p");

        subject.textContent =
            "Subject: " + resource.subject;



        // Create the resource description.

        const description =
            document.createElement("p");

        description.textContent = resource.description;



        // Create the download link.

        const downloadLink =
            document.createElement("a");

        downloadLink.className = "resource-download";

        // Location of the uploaded file.
        // Only add trusted local file paths to the array.

        downloadLink.href = resource.file;

        // download tells the browser to download
        // the local file instead of navigating normally.

        downloadLink.setAttribute("download", "");

        downloadLink.textContent =
            "Download " + resource.fileType + " ↓";



        // Add all generated elements to the card.

        card.append(

            fileLabel,

            title,

            subject,

            description,

            downloadLink

        );


        // Return the completed HTML card.

        return card;

    }



    /* =============================================
       SECTION 4: EMPTY RESOURCE MESSAGE
       ============================================= */

    function showEmptyState(hasResources) {


        // If resources exist but none match the filters,
        // display a different message.

        const heading = hasResources

            ? "No matching resources"

            : "Learning resources coming soon";


        const message = hasResources

            ? "Try another keyword or clear the selected filters."

            : "Lecture notes, assignments, mathematical handouts and other learning materials will be added as they become available.";


        // Create the message container.

        const emptyState =
            document.createElement("div");

        emptyState.className = "resource-empty-state";


        // Create a decorative mathematical symbol.

        const icon =
            document.createElement("span");

        icon.className = "resource-empty-icon";

        icon.textContent = "∑";

        icon.setAttribute("aria-hidden", "true");


        // Create the heading.

        const title =
            document.createElement("h3");

        title.textContent = heading;


        // Create the supporting paragraph.

        const paragraph =
            document.createElement("p");

        paragraph.textContent = message;


        // Add everything to the container.

        emptyState.append(icon, title, paragraph);

        resourceList.appendChild(emptyState);

    }



    /* =============================================
       SECTION 5: SEARCH AND FILTER RESOURCES
       ============================================= */

    function renderResources() {


        // Retrieve the text entered into the search box.
        // toLowerCase makes the search case-insensitive.

        const searchTerm =
            searchInput.value.trim().toLowerCase();



        // Retrieve selected dropdown values.

        const selectedSubject =
            subjectFilter.value;

        const selectedType =
            typeFilter.value;



        // Filter the array of available resources.

        const filteredResources = resources.filter(

            function (resource) {


                // Combine searchable information
                // into one lowercase string.

                const searchableText = [

                    resource.title,

                    resource.subject,

                    resource.type,

                    resource.description

                ].join(" ").toLowerCase();



                // Check whether the search text matches.

                const matchesSearch =

                    !searchTerm ||

                    searchableText.includes(searchTerm);



                // Check the selected mathematics subject.

                const matchesSubject =

                    selectedSubject === "all" ||

                    resource.subject === selectedSubject;



                // Check the selected resource type.

                const matchesType =

                    selectedType === "all" ||

                    resource.type === selectedType;



                // All three conditions must be true
                // for the resource to be displayed.

                return (

                    matchesSearch &&

                    matchesSubject &&

                    matchesType

                );

            }

        );



        /* =============================================
           UPDATE THE RESOURCE COUNT
           ============================================= */

        resourceCount.textContent =

            `${filteredResources.length} learning resource${

                filteredResources.length === 1 ? "" : "s"

            } available`;



        // Remove the previous search results.

        resourceList.replaceChildren();



        // Display an appropriate empty message.

        if (filteredResources.length === 0) {

            showEmptyState(resources.length > 0);

            return;

        }



        // Create a card for each matching resource.

        filteredResources.forEach(function (resource) {

            const card = createResourceCard(resource);

            resourceList.appendChild(card);

        });

    }



    /* =============================================
       SECTION 6: EVENT LISTENERS
       ============================================= */

    // Run the search whenever the user types.

    searchInput.addEventListener(

        "input",

        renderResources

    );



    // Update results whenever the subject changes.

    subjectFilter.addEventListener(

        "change",

        renderResources

    );



    // Update results whenever the resource type changes.

    typeFilter.addEventListener(

        "change",

        renderResources

    );



    /* =============================================
       SECTION 7: CLEAR ALL FILTERS
       ============================================= */

    clearButton.addEventListener("click", function () {


        // Empty the search box.

        searchInput.value = "";


        // Reset dropdown selections.

        subjectFilter.value = "all";

        typeFilter.value = "all";


        // Display all available resources again.

        renderResources();

    });



    /* =============================================
       SECTION 8: INITIALIZE THE RESOURCE LIBRARY
       ============================================= */

    // Display learning resources when the page opens.

    renderResources();


})();


/* END OF TEACHING.JS */
