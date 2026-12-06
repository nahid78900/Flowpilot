
// ========================================
// FLOWPILOT — CONTENT WORKFLOW ASSISTANT
// Version 1.0
// ========================================


// STEP 1: Select HTML elements

const contentForm = document.getElementById("contentForm");

const topicInput = document.getElementById("topic");
const audienceInput = document.getElementById("audience");
const platformInput = document.getElementById("platform");
const objectiveInput = document.getElementById("objective");

const workflowOutput = document.getElementById("workflowOutput");
const qualityCheck = document.getElementById("qualityCheck");


// STEP 2: Listen for form submission

contentForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // STEP 3: Read user input

    const topic = topicInput.value.trim();
    const audience = audienceInput.value;
    const platform = platformInput.value;
    const objective = objectiveInput.value;


    // STEP 4: Validate the topic

    if (topic.length < 5) {

        workflowOutput.textContent =
            "Please enter a topic containing at least 5 characters.";

        qualityCheck.textContent =
            "Workflow not generated. Please provide a more detailed topic.";

        topicInput.focus();

        return;
    }


    // STEP 5: Generate the AI research prompt

    const researchPrompt = `
You are an expert content research assistant.

I need help researching the following content topic.

TOPIC:
${topic}

TARGET AUDIENCE:
${audience}

PLATFORM:
${platform}

CONTENT OBJECTIVE:
${objective}

YOUR TASKS:

1. Explain the topic clearly.
2. Identify the most important information.
3. Suggest useful research angles.
4. Identify relevant facts and statistics.
5. Suggest a suitable content structure.
6. Identify claims that require reliable sources.
7. Highlight possible misinformation or uncertainty.

IMPORTANT RULES:

- Do not invent facts, statistics or sources.
- Distinguish verified information from assumptions.
- Provide source links wherever possible.
- Clearly mention information that needs further verification.
- Keep the response relevant to the selected audience and platform.

Present the final result in a clear, organised format.
`;


    // STEP 6: Display the generated workflow

    workflowOutput.textContent =
        "WORKFLOW GENERATED SUCCESSFULLY\n\n" +

        "1. Content topic: " + topic + "\n" +
        "2. Target audience: " + audience + "\n" +
        "3. Platform: " + platform + "\n" +
        "4. Objective: " + objective + "\n\n" +

        "NEXT ACTION:\n" +
        "Copy the research prompt below and run it in ChatGPT, Gemini or Claude.\n\n" +

        "AI RESEARCH PROMPT:\n\n" +
        researchPrompt;


    // STEP 7: Display quality verification checklist

    qualityCheck.textContent =
        "QUALITY VERIFICATION CHECKLIST\n\n" +

        "☐ Check whether the information is relevant to your topic.\n" +
        "☐ Verify important facts using reliable sources.\n" +
        "☐ Check statistics and dates.\n" +
        "☐ Confirm that source links are genuine.\n" +
        "☐ Identify unsupported or misleading claims.\n" +
        "☐ Review the final content before publishing.\n\n" +

        "Remember: AI-generated information must be checked by a human.";


    // STEP 8: Create or update the copy button

let copyButton = document.getElementById("copyPromptBtn");

if (!copyButton) {
    copyButton = document.createElement("button");
    copyButton.id = "copyPromptBtn";
    copyButton.type = "button";
    workflowOutput.after(copyButton);
}

copyButton.textContent = "Copy AI Research Prompt";

copyButton.onclick = async function () {
    try {
        await navigator.clipboard.writeText(researchPrompt);
        copyButton.textContent = "Copied successfully!";
    } catch (error) {
        copyButton.textContent =
            "Copy unavailable — select and copy the prompt manually.";
    }
};


    // STEP 9: Scroll to the generated result

    workflowOutput.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


/* ==========================================
   FLOWPILOT — STEP 5.5
   PROFESSIONAL QUALITY REPORT
========================================== */


// STEP 1: Select HTML elements

const aiResponseInput = document.getElementById("aiResponse");

const analyzeButton = document.getElementById("analyzeBtn");

const analysisResult = document.getElementById("analysisResult");


// STEP 2: Listen for the Analyze button click

analyzeButton.addEventListener("click", function () {

    const response = aiResponseInput.value.trim();


    // STEP 3: Validate the response

    if (response.length === 0) {

        analysisResult.textContent =
            "Please paste an AI-generated research response before starting the analysis.";

        aiResponseInput.focus();

        return;
    }


    // STEP 4: Create the checks collection

    const checks = [];

    let passedChecks = 0;


    // CHECK 1: Response length

    if (response.length >= 300) {

        checks.push({
            title: "Response Length",
            status: "PASS",
            message: "The response contains enough text for a basic review."
        });

        passedChecks++;

    } else {

        checks.push({
            title: "Response Length",
            status: "WARNING",
            message: "The response is quite short. Consider adding more research detail."
        });

    }


    // CHECK 2: Source URLs

    const urlPattern = /https?:\/\/[^\s<>"']+/gi;

    const urls = response.match(urlPattern) || [];

    if (urls.length > 0) {

        checks.push({
            title: "Source URLs",
            status: "PASS",
            message: "Detected " + urls.length + " possible source URL(s). Open and verify each link."
        });

        passedChecks++;

    } else {

        checks.push({
            title: "Source URLs",
            status: "WARNING",
            message: "No source URLs were detected. Add reliable references where appropriate."
        });

    }


    // CHECK 3: Numerical references

    const numberPattern = /\b\d+(?:,\d{3})*(?:\.\d+)?%?\b/g;

    const numbers = response.match(numberPattern) || [];

    if (numbers.length > 0) {

        checks.push({
            title: "Numerical References",
            status: "REVIEW",
            message: "Detected " + numbers.length + " possible numerical reference(s). Verify their accuracy and sources."
        });

    } else {

        checks.push({
            title: "Numerical References",
            status: "INFO",
            message: "No obvious numerical references were detected."
        });

    }


    // CHECK 4: Dates and years

    const datePattern =
        /\b(?:19|20)\d{2}\b|\b\d{1,2}[/-]\d{1,2}[/-](?:\d{2}|\d{4})\b/g;

    const dates = response.match(datePattern) || [];

    if (dates.length > 0) {

        checks.push({
            title: "Dates and Years",
            status: "REVIEW",
            message: "Detected " + dates.length + " possible date/year reference(s). Check whether they are accurate and current."
        });

    } else {

        checks.push({
            title: "Dates and Years",
            status: "INFO",
            message: "No obvious dates or years were detected."
        });

    }


    // CHECK 5: Content structure

    const hasHeadings = /^#{1,6}\s+.+/m.test(response);

    const hasBulletPoints = /^\s*[-*•]\s+.+/m.test(response);

    const hasNumberedSections = /^\s*\d+[.)]\s+.+/m.test(response);

    if (hasHeadings || hasBulletPoints || hasNumberedSections) {

        checks.push({
            title: "Content Structure",
            status: "PASS",
            message: "Headings, bullet points or numbered sections were detected."
        });

        passedChecks++;

    } else {

        checks.push({
            title: "Content Structure",
            status: "WARNING",
            message: "No obvious headings, bullet points or numbered sections were detected."
        });

    }


    // STEP 5: Calculate the basic indicator score

    const totalChecks = 3;

    const score = Math.round(
        (passedChecks / totalChecks) * 100
    );


    // STEP 6: Count different result types

    const warningCount = checks.filter(
        check => check.status === "WARNING"
    ).length;

    const reviewCount = checks.filter(
        check => check.status === "REVIEW"
    ).length;


    // STEP 7: Create the report container

    analysisResult.replaceChildren();

    const dashboard = document.createElement("div");

    dashboard.className = "report-dashboard";


    // STEP 8: Create the report header

    const header = document.createElement("div");

    header.className = "report-header";


    const headerText = document.createElement("div");


    const title = document.createElement("div");

    title.className = "report-title";

    title.textContent = "Research Quality Report";


    const subtitle = document.createElement("div");

    subtitle.className = "report-subtitle";

    subtitle.textContent = "Automated text and structure analysis";


    headerText.append(title, subtitle);


    const scoreCircle = document.createElement("div");

    scoreCircle.className = "report-score";


    const scoreValue = document.createElement("strong");

    scoreValue.textContent = score + "%";


    const scoreLabel = document.createElement("span");

    scoreLabel.textContent = "Indicator";


    scoreCircle.append(scoreValue, scoreLabel);

    header.append(headerText, scoreCircle);

    dashboard.appendChild(header);


    // STEP 9: Create summary statistics

    const summary = document.createElement("div");

    summary.className = "report-summary";


    const stats = [
        {
            value: passedChecks + "/" + totalChecks,
            label: "Checks passed"
        },
        {
            value: warningCount,
            label: "Warnings"
        },
        {
            value: reviewCount,
            label: "Manual reviews"
        }
    ];


    stats.forEach(function (stat) {

        const card = document.createElement("div");

        card.className = "report-stat";


        const value = document.createElement("strong");

        value.textContent = stat.value;


        const label = document.createElement("span");

        label.textContent = stat.label;


        card.append(value, label);

        summary.appendChild(card);

    });


    dashboard.appendChild(summary);


    // STEP 10: Create the detailed checks section

    const checksSection = document.createElement("section");

    checksSection.className = "report-section";


    const checksHeading = document.createElement("h3");

    checksHeading.textContent = "Analysis Results";


    const checksContainer = document.createElement("div");

    checksContainer.className = "report-checks";


    checksSection.append(checksHeading, checksContainer);


    checks.forEach(function (check) {

        const card = document.createElement("div");

        card.className = "report-check";


        const top = document.createElement("div");

        top.className = "report-check-top";


        const checkTitle = document.createElement("h4");

        checkTitle.textContent = check.title;


        const badge = document.createElement("span");

        badge.className =
            "report-status status-" + check.status.toLowerCase();

        badge.textContent = check.status;


        const message = document.createElement("p");

        message.textContent = check.message;


        top.append(checkTitle, badge);

        card.append(top, message);

        checksContainer.appendChild(card);

    });


    dashboard.appendChild(checksSection);


    // STEP 11: Create the human-review section

    const reviewSection = document.createElement("section");

    reviewSection.className = "report-section";


    const reviewHeading = document.createElement("h3");

    reviewHeading.textContent = "Human Verification Required";


    const reviewList = document.createElement("ol");

    reviewList.className = "report-review-list";


    const reviewTasks = [
        "Verify important claims using trustworthy sources.",
        "Open source links and confirm they support the claims.",
        "Check statistics, dates and numerical information.",
        "Look for missing context or misleading statements.",
        "Review the response before using or publishing it."
    ];


    reviewTasks.forEach(function (task) {

        const item = document.createElement("li");

        item.textContent = task;

        reviewList.appendChild(item);

    });


    reviewSection.append(reviewHeading, reviewList);

    dashboard.appendChild(reviewSection);


    // STEP 12: Create the limitations notice

    const limitation = document.createElement("div");

    limitation.className = "report-limitation";


    const limitationHeading = document.createElement("h3");

    limitationHeading.textContent = "Important Limitations";


    const limitationText = document.createElement("p");

    limitationText.textContent =
        "This report checks basic text patterns and structure. " +
        "It does not verify factual accuracy, source credibility, " +
        "or whether the cited sources genuinely support the claims. " +
        "The indicator is not an accuracy or credibility score.";


    limitation.append(limitationHeading, limitationText);

    dashboard.appendChild(limitation);


    // STEP 13: Display the completed report

    analysisResult.appendChild(dashboard);


    // STEP 14: Scroll to the report

    analysisResult.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

});

/* ==========================================
   FLOWPILOT — STEP 6
   EXPORT AND REPORT HISTORY
========================================== */


// STEP 1: Select the export and history elements

const exportFormat = document.getElementById("exportFormat");

const downloadReportBtn = document.getElementById("downloadReportBtn");

const saveReportBtn = document.getElementById("saveReportBtn");

const exportMessage = document.getElementById("exportMessage");

const reportHistory = document.getElementById("reportHistory");

const clearHistoryBtn = document.getElementById("clearHistoryBtn");


// STEP 7 — History management controls
const historySearch = document.getElementById("historySearch");
const historyPlatform = document.getElementById("historyPlatform");
const historySort = document.getElementById("historySort");

function syncHistoryPlatformOptions() {

    const selectedValue = historyPlatform.value;

    historyPlatform.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "All Platforms";

    historyPlatform.appendChild(allOption);

    Array.from(platformInput.options).forEach(function (option) {

        if (option.value.trim() === "") {
            return;
        }

        const filterOption = document.createElement("option");

        filterOption.value = option.value;
        filterOption.textContent = option.textContent;

        historyPlatform.appendChild(filterOption);

    });

    const matchingOption = Array.from(historyPlatform.options).find(
        option => option.value === selectedValue
    );

    historyPlatform.value = matchingOption ? selectedValue : "all";

}


// STEP 2: Set the LocalStorage key

const HISTORY_KEY = "flowpilot_report_history";

const MAX_SAVED_REPORTS = 20;


// STEP 3: Get the current analysis report

function getCurrentAnalysisText() {

    const dashboard = analysisResult.querySelector(".report-dashboard");

    if (!dashboard) {
        return "";
    }

    return dashboard.innerText.trim();
}


// STEP 4: Build the combined report

function buildCombinedReport() {

    const topic = topicInput.value.trim();

    const audience = audienceInput.value;

    const platform = platformInput.value;

    const objective = objectiveInput.value;

    const response = aiResponseInput.value.trim();

    const analysis = getCurrentAnalysisText();


    if (!topic) {
        exportMessage.textContent =
            "Please generate a content brief before exporting.";

        return null;
    }

    if (!response || !analysis) {
        exportMessage.textContent =
            "Please paste and analyze an AI research response before exporting.";

        return null;
    }


    const report = `# FLOWPILOT — RESEARCH REPORT

## CONTENT BRIEF

**Topic:** ${topic}

**Target Audience:** ${audience}

**Platform:** ${platform}

**Objective:** ${objective}


## AI-GENERATED RESEARCH RESPONSE

${response}


## RESEARCH QUALITY ANALYSIS

${analysis}


## IMPORTANT NOTE

This report contains automated text-pattern and structure checks.
It does not independently verify factual accuracy or source credibility.
Human review is required before using or publishing the research.

---
Generated using FlowPilot.
`;


    return {
        topic,
        audience,
        platform,
        objective,
        response,
        analysis,
        report
    };

}


// STEP 5: Download the report

downloadReportBtn.addEventListener("click", function () {

    const data = buildCombinedReport();

    if (!data) {
        return;
    }


    const format = exportFormat.value;

    const extension = format === "md" ? "md" : "txt";

    const mimeType = format === "md"
        ? "text/markdown;charset=utf-8"
        : "text/plain;charset=utf-8";


    const safeTopic = data.topic
        .replace(/[^a-z0-9]/gi, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 50) || "research";


    const fileName = "flowpilot-" + safeTopic + "." + extension;


    const blob = new Blob(
        [data.report],
        { type: mimeType }
    );


    const downloadURL = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");

    downloadLink.href = downloadURL;

    downloadLink.download = fileName;

    document.body.appendChild(downloadLink);

    downloadLink.click();

    downloadLink.remove();

    URL.revokeObjectURL(downloadURL);


    exportMessage.textContent =
        "Your research report has been downloaded successfully.";

});


// STEP 6: Read saved history safely

function getSavedReports() {

    try {

        const storedReports = localStorage.getItem(HISTORY_KEY);

        if (!storedReports) {
            return [];
        }

        const parsedReports = JSON.parse(storedReports);

        return Array.isArray(parsedReports)
            ? parsedReports
            : [];

    } catch (error) {

        console.error("Could not read FlowPilot history:", error);

        return [];

    }

}


// STEP 7: Save history safely

function storeSavedReports(reports) {

    try {

        localStorage.setItem(
            HISTORY_KEY,
            JSON.stringify(reports)
        );

        return true;

    } catch (error) {

        console.error("Could not save FlowPilot history:", error);

        return false;

    }

}


// STEP 8: Render the saved report history
 
function renderReportHistory() {

    // Get all saved reports
    const allReports = getSavedReports();

    // Read filter values
    const searchTerm = historySearch.value.trim().toLowerCase();
    const selectedPlatform = historyPlatform.value;
    const sortOrder = historySort.value;

    // Search and filter reports
    let reports = allReports.filter(function (report) {

        const topic = String(report.topic || "").toLowerCase();

        const matchesSearch = topic.includes(searchTerm);

        const matchesPlatform =
            selectedPlatform === "all" ||
            report.platform === selectedPlatform;

        return matchesSearch && matchesPlatform;

    });

    // Sort reports by saved date
    reports.sort(function (a, b) {

        const dateA = new Date(a.createdAt).getTime() || 0;
        const dateB = new Date(b.createdAt).getTime() || 0;

        if (sortOrder === "oldest") {
            return dateA - dateB;
        }

        return dateB - dateA;

    });

    // Clear existing history display
    reportHistory.replaceChildren();

    // No reports saved at all
    if (allReports.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "history-empty";

        emptyMessage.textContent =
            "No saved reports yet. Save a report to see it here.";

        reportHistory.appendChild(emptyMessage);

        return;
    }

    // Reports exist, but none match the filters
    if (reports.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "history-empty";

        emptyMessage.textContent =
            "No reports match your search or selected platform.";

        reportHistory.appendChild(emptyMessage);

        return;
    }

    // Display filtered and sorted reports
    reports.forEach(function (report) {

        const item = document.createElement("div");

        item.className = "history-item";

        const details = document.createElement("div");

        const heading = document.createElement("h4");

        heading.textContent = report.topic;

        const date = document.createElement("p");

        date.textContent =
            "Saved: " + new Date(report.createdAt).toLocaleString();

        details.append(heading, date);

        const actions = document.createElement("div");

        actions.className = "history-actions";

        // OPEN BUTTON
        const openButton = document.createElement("button");

        openButton.type = "button";

        openButton.textContent = "Open";

        openButton.addEventListener("click", function () {

            topicInput.value = report.topic;

            audienceInput.value = report.audience;

            platformInput.value = report.platform;

            objectiveInput.value = report.objective;

            aiResponseInput.value = report.response;

            analyzeButton.click();

            exportMessage.textContent =
                "Saved report opened successfully.";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

        // DELETE BUTTON
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {

            const updatedReports = getSavedReports().filter(
                saved => saved.id !== report.id
            );

            if (storeSavedReports(updatedReports)) {

                renderReportHistory();

                exportMessage.textContent =
                    "Saved report deleted.";

            } else {

                exportMessage.textContent =
                    "Unable to update saved history. Check browser storage.";

            }

        });

        actions.append(openButton, deleteButton);

        item.append(details, actions);

        reportHistory.appendChild(item);

    });

}


// STEP 9: Save the current report

saveReportBtn.addEventListener("click", function () {

    const data = buildCombinedReport();

    if (!data) {
        return;
    }


    const reports = getSavedReports();


    const newReport = {

        id: Date.now().toString() + "-" + Math.random().toString(36).slice(2, 8),

        topic: data.topic,

        audience: data.audience,

        platform: data.platform,

        objective: data.objective,

        response: data.response,

        analysis: data.analysis,

        report: data.report,

        createdAt: new Date().toISOString()

    };


    reports.unshift(newReport);


    const limitedReports = reports.slice(0, MAX_SAVED_REPORTS);


    if (storeSavedReports(limitedReports)) {

        renderReportHistory();

        exportMessage.textContent =
            "Your research report has been saved in this browser.";

    } else {

        exportMessage.textContent =
            "Could not save the report. Browser storage may be full or unavailable.";

    }

});


// STEP 10: Clear all saved history

clearHistoryBtn.addEventListener("click", function () {

    const reports = getSavedReports();

    if (reports.length === 0) {

        exportMessage.textContent =
            "There are no saved reports to clear.";

        return;
    }


    const confirmed = window.confirm(
        "Are you sure you want to delete all saved FlowPilot reports from this browser?"
    );


    if (!confirmed) {
        return;
    }


    if (storeSavedReports([])) {

        renderReportHistory();

        exportMessage.textContent =
            "All saved reports have been cleared.";

    } else {

        exportMessage.textContent =
            "Unable to clear saved history.";

    }

});


// STEP 11: Load saved history when FlowPilot opens

// STEP 7 — Initialise platform filter
syncHistoryPlatformOptions();

// Search reports as the user types
historySearch.addEventListener("input", renderReportHistory);

// Filter reports by platform
historyPlatform.addEventListener("change", renderReportHistory);

// Sort reports by date
historySort.addEventListener("change", renderReportHistory);

renderReportHistory();
