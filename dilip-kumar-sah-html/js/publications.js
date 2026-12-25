
/* =========================================================
   DILIP KUMAR SAH — ACADEMIC WEBSITE

   File: publications.js

   PURPOSE:
   1. Generate research publication cards
   2. Open original research paper links
   3. Display selected papers on the homepage
   4. Search publications
   5. Filter publications
   6. Display collaborator names
   ========================================================= */


(function () {

    "use strict";


    /* =============================================
       SECTION 1: LOAD PUBLICATION DATA
       ============================================= */

    // Retrieve the publications array from data.js.
    // If the data is unavailable, use an empty array.

    const records =
        (window.SITE_DATA && window.SITE_DATA.publications) || [];



    /* =============================================
       SECTION 2: HTML SECURITY FUNCTION
       ============================================= */

    // Converts special characters into safe HTML text.
    // This prevents text from accidentally becoming HTML code.

    function escapeHTML(value) {

        return String(value || "").replace(

            /[&<>"']/g,

            function (char) {

                return {

                    "&": "&amp;",

                    "<": "&lt;",

                    ">": "&gt;",

                    '"': "&quot;",

                    "'": "&#39;"

                }[char];

            }

        );

    }



    /* =============================================
       SECTION 3: PUBLICATION STATUS COLOURS
       ============================================= */

    // Returns the appropriate CSS class depending
    // on the publication status.

    function statusClass(key) {

        return ({

            published: "status-accepted",

            accepted: "status-accepted",

            review: "status-review",

            editor: "status-editor",

            progress: "status-progress"

        })[key] || "status-progress";

    }



    /* =============================================
       SECTION 4: GET THE ORIGINAL PAPER LINK
       ============================================= */

    // Reads articleUrl from the publication object.

    // Only HTTPS URLs are accepted.

    // If there is no valid external URL,
    // open the internal publication detail page instead.

    function articleLink(record) {

        try {

            const url = new URL(record.articleUrl);

            if (url.protocol === "https:") {

                return url.href;

            }

        } catch (error) {

            // Missing or invalid URL.
            // Continue to the internal fallback page.

        }

        return "publication.html?id=" +
            encodeURIComponent(record.id);

    }



    /* =============================================
       SECTION 5: GENERATE PUBLICATION CARDS
       ============================================= */

    // This function receives one research paper object
    // and returns the HTML for its publication card.

    function publicationCard(record) {


        // Retrieve the actual research paper link

        const link = escapeHTML(articleLink(record));


        // Combine the journal information

        const journalDetails = [

            record.journal,

            record.year,

            record.volume && "Vol. " + record.volume,

            record.issue && "No. " + record.issue,

            record.pages

        ].filter(Boolean).join(" · ");


        // The backtick symbol creates a template literal.
        // ${} inserts JavaScript values into the HTML.

        return `

            <article class="publication-item">

                <div>

                    <!-- Publication status -->

                    <span class="status-pill ${statusClass(record.statusKey)}">

                        ${escapeHTML(record.status)}

                    </span>


                    <!-- Clickable research paper title -->

                    <h3>

                        <a
                            href="${link}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >

                            ${escapeHTML(record.title)}

                        </a>

                    </h3>


                    <!-- Author information -->

                    <p class="authors">

                        ${escapeHTML(record.authors)}

                    </p>


                    <!-- Journal, year, volume and pages -->

                    <p class="pub-note">

                        ${escapeHTML(journalDetails)}

                    </p>


                    <!-- Mathematical research category -->

                    <span class="pub-subject">

                        ${escapeHTML(record.subject)}

                    </span>


                    <!-- DOI and additional information -->

                    <p class="pub-note">

                        ${record.doi
                            ? "DOI: " + escapeHTML(record.doi) + " · "
                            : ""
                        }

                        ${escapeHTML(record.note)}

                    </p>


                    <!-- Read research paper link -->

                    <a
                        class="text-link"
                        href="${link}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        Read research paper ↗

                    </a>

                </div>


                <!-- External link arrow -->

                <a
                    class="publication-open"
                    href="${link}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open research paper: ${escapeHTML(record.title)} (new tab)"
                >

                    ↗

                </a>

            </article>

        `;

    }



    /* =============================================
       SECTION 6: HOMEPAGE SELECTED PUBLICATIONS
       ============================================= */

    function setupHomePreview() {


        // Find the publication container in index.html

        const container =
            document.getElementById("home-publications");


        // Stop this function if the container
        // does not exist on the current page.

        if (!container) return;


        // Select the first three research papers.
        // Change 3 to another number if desired.

        const featured = records.slice(0, 3);


        // Generate a smaller card for every selected paper.

        container.innerHTML = featured.map(function (record) {

            const link = escapeHTML(articleLink(record));

            return `

                <article class="home-publication-item">

                    <div>

                        <span class="status-pill ${statusClass(record.statusKey)}">

                            ${escapeHTML(record.status)}

                        </span>


                        <!-- Clicking the title opens the paper -->

                        <h3>

                            <a
                                href="${link}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                ${escapeHTML(record.title)}

                            </a>

                        </h3>


                        <!-- Author names -->

                        <p>

                            ${escapeHTML(record.authors)}

                        </p>

                    </div>


                    <!-- Clickable external link arrow -->

                    <a
                        class="home-record-link"
                        href="${link}"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Read research paper: ${escapeHTML(record.title)} (new tab)"
                    >

                        ↗

                    </a>

                </article>

            `;

        }).join("");

    }



    /* =============================================
       SECTION 7: PUBLICATION SEARCH AND FILTERS
       ============================================= */

    function setupPublicationFilters() {


        // Find the publication list container

        const list =
            document.getElementById("publication-list");


        // Stop if we are not on the publications page

        if (!list) return;


        // Find all search and filter controls

        const search =
            document.getElementById("publication-search");

        const status =
            document.getElementById("status-filter");

        const subject =
            document.getElementById("subject-filter");

        const count =
            document.getElementById("publication-count");

        const clear =
            document.getElementById("clear-filters");


        // Stop safely if any required control is missing

        if (!search || !status || !subject || !count || !clear) {
            return;
        }



        /* -----------------------------------------
           CREATE STATUS FILTER OPTIONS
           ----------------------------------------- */

        // Set removes duplicate values.

        const statuses = [
            ...new Set(records.map(record => record.status))
        ];


        // Create one dropdown option for each status

        statuses.forEach(function (value) {

            const option =
                document.createElement("option");

            option.value = value;

            option.textContent = value;

            status.appendChild(option);

        });



        /* -----------------------------------------
           CREATE SUBJECT FILTER OPTIONS
           ----------------------------------------- */

        const subjects = [
            ...new Set(records.map(record => record.subject))
        ];


        subjects.forEach(function (value) {

            const option =
                document.createElement("option");

            option.value = value;

            option.textContent = value;

            subject.appendChild(option);

        });



        /* -----------------------------------------
           DISPLAY MATCHING PUBLICATIONS
           ----------------------------------------- */

        function render() {


            // Convert search text to lowercase
            // so uppercase and lowercase both work.

            const term =
                search.value.trim().toLowerCase();


            // Retrieve the selected filter values

            const statusValue = status.value;

            const subjectValue = subject.value;



            // Filter the research paper array

            const filtered = records.filter(function (record) {


                // Combine searchable information

                const searchable = [

                    record.title,

                    record.authors,

                    record.subject,

                    record.journal,

                    record.year,

                    record.doi

                ].join(" ").toLowerCase();



                // Check whether the paper matches the search

                const matchesSearch =
                    !term || searchable.includes(term);


                // Check publication status

                const matchesStatus =
                    statusValue === "all" ||
                    record.status === statusValue;


                // Check research subject

                const matchesSubject =
                    subjectValue === "all" ||
                    record.subject === subjectValue;



                // A publication must satisfy all three conditions

                return matchesSearch &&
                       matchesStatus &&
                       matchesSubject;

            });



            /* Update the number of matching publications */

            count.textContent =
                `${filtered.length} research paper${filtered.length === 1 ? "" : "s"}`;



            /* Display the matching publication cards */

            if (filtered.length > 0) {

                list.innerHTML = filtered
                    .map(publicationCard)
                    .join("");

            } else {

                list.innerHTML = `

                    <div class="empty-state">

                        No research papers match your search.
                        Try another keyword or clear the filters.

                    </div>

                `;

            }

        }



        /* -----------------------------------------
           SEARCH AND FILTER EVENT LISTENERS
           ----------------------------------------- */

        // Run render whenever the user types.

        search.addEventListener("input", render);


        // Run render whenever a dropdown changes.

        status.addEventListener("change", render);

        subject.addEventListener("change", render);



        /* -----------------------------------------
           CLEAR ALL FILTERS
           ----------------------------------------- */

        clear.addEventListener("click", function () {

            search.value = "";

            status.value = "all";

            subject.value = "all";

            render();

        });



        // Display all publications when the page opens.

        render();

    }



    /* =============================================
       SECTION 8: INDIVIDUAL PUBLICATION PAGE
       ============================================= */

    // Handles links such as:
    // publication.html?id=menger-contraction

    function setupPublicationDetail() {


        const container =
            document.getElementById("publication-detail");


        // Stop if this is not the detail page

        if (!container) return;



        // Retrieve the publication ID from the URL.

        const id = new URLSearchParams(
            window.location.search
        ).get("id");



        // Find the corresponding publication object.

        const record = records.find(function (item) {

            return item.id === id;

        });



        // Display an error if the publication does not exist.

        if (!record) {

            container.innerHTML = `

                <h1>Research paper not found.</h1>

                <p class="page-lead">

                    The requested research paper could not be located.

                </p>

                <a
                    class="button button-coral"
                    href="publications.html"
                >

                    Back to publications

                </a>

            `;

            return;

        }



        /* -----------------------------------------
           OPEN THE ACTUAL RESEARCH PAPER
           ----------------------------------------- */

        const destination = articleLink(record);


        // Redirect the browser to the original paper.

        if (destination.startsWith("https://")) {

            window.location.replace(destination);

            return;

        }



        /* -----------------------------------------
           FALLBACK INFORMATION

           If the research paper does not have
           a valid external URL, show its details.
           ----------------------------------------- */

        document.title =
            record.title + " | Dilip Kumar Sah";


        container.innerHTML = `

            <span class="status-pill ${statusClass(record.statusKey)}">

                ${escapeHTML(record.status)}

            </span>

            <h1>

                ${escapeHTML(record.title)}

            </h1>

            <p class="detail-authors">

                ${escapeHTML(record.authors)}

            </p>

            <p class="detail-description">

                ${escapeHTML(record.journal)}

            </p>

            <p class="detail-description">

                ${escapeHTML(record.description || record.note)}

            </p>

            <p class="accuracy-note">

                An online research paper link is not currently available.

            </p>

            <a
                class="detail-back"
                href="publications.html"
            >

                ← Back to publications

            </a>

        `;

    }



    /* =============================================
       SECTION 9: DISPLAY RESEARCH COLLABORATORS
       ============================================= */

    function setupCollaborators() {


        // Find the collaborator container

        const container =
            document.getElementById("collaborator-list");


        if (!container) return;



        // Retrieve names from data.js

        const names =
            (window.SITE_DATA &&
             window.SITE_DATA.collaborators) || [];



        // Generate one card for every collaborator.

        container.innerHTML = names.map(

            function (name, index) {

                return `

                    <article class="collaborator-card">

                        <span>

                            RESEARCH NETWORK /
                            ${String(index + 1).padStart(2, "0")}

                        </span>

                        <h3>

                            ${escapeHTML(name)}

                        </h3>

                    </article>

                `;

            }

        ).join("");

    }



    /* =============================================
       SECTION 10: INITIALIZE THE WEBSITE FEATURES
       ============================================= */

    // DOMContentLoaded means the HTML document
    // has finished loading.

    document.addEventListener(

        "DOMContentLoaded",

        function () {

            // Display selected homepage publications

            setupHomePreview();


            // Enable publication search and filters

            setupPublicationFilters();


            // Handle individual research paper links

            setupPublicationDetail();


            // Display research collaborators

            setupCollaborators();

        }

    );


})();

/* END OF PUBLICATIONS.JS */
