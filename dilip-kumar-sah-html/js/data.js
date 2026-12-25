
/* =========================================================
   DILIP KUMAR SAH — ACADEMIC WEBSITE

   File: data.js

   PURPOSE:
   This file stores the academic information used
   throughout the website.

   Edit this file whenever you want to add research papers,
   update academic links or modify collaborator information.
   ========================================================= */


window.SITE_DATA = {

    /* =============================================
       SECTION 1: PERSONAL AND ACADEMIC PROFILE
       ============================================= */

    profile: {

        name: "Dilip Kumar Sah",

        designation: "Assistant Lecturer",

        institution: "Patan Multiple Campus",

        university: "Tribhuvan University",

        country: "Nepal",

        qualification: "M.Sc. Mathematics",

        doctoralStatus: "PhD Scholar",

        doctoralAffiliation:
            "Central Department of Mathematics, Tribhuvan University",

        researchArea:
            "Fixed Point Theory and its Applications",


        // Professional photograph location
        portrait: "assets/images/dilip-kumar-sah.jpg.png",


        // Default photograph placeholder
        portraitPlaceholder:
            "assets/images/portrait-placeholder.svg",


        // Official website domain
        domain: "https://dilipksah.com.np",


        // Add the confirmed professional email address here
        email: "",


        /* =============================================
           EXTERNAL ACADEMIC PROFILE LINKS

           Paste the actual profile URLs between
           the quotation marks when available.
           ============================================= */

        profiles: {

            googleScholar: "",

            orcid: "",

            researchGate: "",

            linkedIn: "",

            institutional: ""

        }

    },


    /* =============================================
       SECTION 2: RESEARCH COLLABORATORS

       These names are stored in a JavaScript array.
       Confirm their collaboration details before launch.
       ============================================= */

    collaborators: [

        "Uday Kumar Karn",

        "Chet Raj Bhatta",

        "Kanhaiya Jha",

        "Ajay Kumar Chaudhary",

        "Rashmi Kenvat",

        "Suresh Kumar Sahani"

    ],


    /* =============================================
       SECTION 3: RESEARCH PUBLICATIONS

       Each publication is a JavaScript object.

       id         = Unique identifier
       title      = Research paper title
       authors    = Names of the authors
       journal    = Journal name
       year       = Publication year
       volume     = Journal volume
       issue      = Journal issue
       pages      = Page numbers
       doi        = Digital Object Identifier
       status     = Publication status
       statusKey  = Used for CSS badge styling
       subject    = Research category
       articleUrl = Actual research paper link
       note       = Additional information

       IMPORTANT:
       articleUrl determines which website or PDF opens
       when a visitor clicks the publication.
       ============================================= */

    publications: [


        /* =========================================
           RESEARCH PAPER 1
           ========================================= */

        {

            id: "real-function-induced-contraction",

            title: "A Real Function-Induced Contraction Principle in Menger Probabilistic Metric Spaces",

            authors: "Dilip Kumar Sah, Uday Kumar Karn, Chet Raj Bhatta and Ajay Kumar Chaudhary",

            journal: "Letters in Biomathematics (online listing)",

            year: "",

            volume: "",

            issue: "",

            pages: "",

            doi: "10.30707/jfsp4s76",

            status: "Online article — details to confirm",

            statusKey: "review",

            subject: "Menger Probabilistic Metric Spaces",


            // Clicking this publication opens this URL
            articleUrl: "https://lettersinbiomath.org/article-view.php?id=1353",

            note: "Online article listing. Final bibliographic details and publisher information require confirmation."

        },


        /* =========================================
           RESEARCH PAPER 2
           ========================================= */

        {

            id: "weaker-forms-commuting",

            title: "Weaker Forms of Commuting Mappings in Metric and Menger Probabilistic Metric Space",

            // Author spelling retained from the journal record
            authors: "Dilip Kumar Shah, Chet Raj Bhatta and Ajay Kumar Chaudhary",

            journal: "Journal of Institute of Science and Technology",

            year: "2025",

            volume: "30",

            issue: "1",

            pages: "1–10",

            doi: "10.3126/jist.v30i1.71306",

            status: "Published",

            statusKey: "published",

            subject: "Metric and Menger Probabilistic Metric Spaces",


            // Opens the research paper on Nepal Journals Online
            articleUrl: "https://www.nepjol.info/index.php/JIST/article/view/71306/57827",

            note: "Full research paper. The journal prints the first author's surname as Shah."

        },


        /* =========================================
           RESEARCH PAPER 3
           ========================================= */

        {

            id: "chatterjea-b-metric",

            title: "Results on Chatterjea’s Contraction in b-Metric Space",

            authors: "Dilip Kumar Sah, Ajay Kumar Chaudhary and Chet Raj Bhatta",

            journal: "Patan Prospective Journal",

            year: "2024",

            volume: "4",

            issue: "2",

            pages: "34–47",

            doi: "10.3126/ppj.v4i2.79147",

            status: "Published",

            statusKey: "published",

            subject: "b-Metric Spaces",


            // Direct link to the research paper PDF
            articleUrl: "https://www.nepjol.info/index.php/ppj/article/download/79147/60621/228092",

            note: "Full research paper available through Nepal Journals Online."

        },


        /* =========================================
           RESEARCH PAPER 4
           ========================================= */

        {

            id: "menger-contraction",

            title: "Menger Space and Some Contraction Mappings",

            authors: "Ajay Kumar Chaudhary, Chet Raj Bhatta and Dilip Kumar Sah",

            journal: "Communications on Applied Nonlinear Analysis",

            year: "2024",

            volume: "31",

            issue: "7s",

            pages: "641–648",

            doi: "10.52783/cana.v31.1404",

            status: "Published",

            statusKey: "published",

            subject: "Menger Probabilistic Metric Spaces",


            // Original journal article page
            articleUrl: "https://internationalpubls.com/index.php/cana/article/view/1404",

            note: "Journal article page with a PDF link."

        },


        /* =========================================
           RESEARCH PAPER 5
           ========================================= */

        {

            id: "best-approximation-soft",

            title: "Best Approximation in Soft Metric Spaces",

            authors: "Dilip Kumar Sah, Rashmi Kenvat, Aman Kumar Chaudhary, Uday Kumar Karn, Chet Raj Bhatta and Ajay Kumar Chaudhary",

            journal: "International Journal of Applied Mathematics (as printed on online copy)",

            year: "2025",

            volume: "38",

            issue: "9s",

            pages: "",

            doi: "10.12732/IJAM.V38I9S.895",

            status: "Online copy — details to confirm",

            statusKey: "review",

            subject: "Soft Metric Spaces",


            // Available online copy of the research paper
            articleUrl: "https://www.academia.edu/165789964/BEST_APPROXIMATION_IN_SOFT_METRIC_SPACES",

            note: "Online research paper copy. Publisher link and DOI registration require independent confirmation."

        }


        /* =============================================
           ADD FUTURE RESEARCH PAPERS HERE

           Add a comma after the previous object,
           then copy an existing publication object
           and replace its information.

           Make sure every publication has a unique ID.
           ============================================= */

    ]

};
