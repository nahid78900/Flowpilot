# FlowPilot — Content Research & Workflow Assistant

FlowPilot is a browser-based content research and workflow assistant that helps users create structured AI research prompts, analyse AI-generated responses using basic quality indicators, review results, and manage research reports.

It uses a human-in-the-loop workflow: users generate prompts in FlowPilot, run them manually in an external AI tool, and paste the responses back into FlowPilot for analysis.

## Features

- **Structured prompt generation:** Create research prompts using a topic, target audience, platform, and objective.
- **Input validation:** Check required inputs before generating a prompt.
- **Manual AI-assisted workflow:** Copy the generated prompt and use it with an external AI tool.
- **Response analysis:** Analyse pasted responses using basic indicators, including response length, URL presence, numerical references, dates or years, and content structure.
- **Visual quality report:** Display analysis results with status indicators and a human-review checklist.
- **Report export:** Download combined reports in Markdown (`.md`) or plain text (`.txt`) format.
- **Report history:** Save, open, search, filter, sort, and delete reports.
- **Local data storage:** Store report history in the browser using LocalStorage, with support for managing up to 20 saved reports.
- **Responsive interface:** Use the application on desktop and mobile screen sizes.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage
- Browser APIs for clipboard operations and file downloads

No backend server, database, or external AI API is required for the current version.

## Getting Started

### Requirements

- A modern web browser
- The FlowPilot project files

### Run Locally

1. Download or clone the FlowPilot repository.
2. Open the project folder.
3. Locate `index.html`.
4. Open `index.html` in a modern web browser.

Alternatively, open the project folder in Visual Studio Code and use a local development server if available.

No package installation, build process, or environment variables are required for the current version.

## How the Manual AI-Assisted Workflow Works

1. **Enter research details:** Provide a topic, target audience, platform, and objective.
2. **Generate a prompt:** FlowPilot creates a structured research prompt based on the submitted details.
3. **Use an external AI tool:** Copy the prompt and manually submit it to an AI assistant such as ChatGPT, Gemini, or Claude.
4. **Paste the response:** Copy the AI-generated response and paste it into FlowPilot.
5. **Analyse the response:** Run the quality analyser to check basic response characteristics and generate a visual report.
6. **Review the findings:** Use the report and human-review checklist to identify areas that may need further investigation.
7. **Save or export:** Save the report in browser history or download it as a Markdown or plain text file.

## Important Limitations

- **No direct AI API integration:** FlowPilot does not communicate directly with ChatGPT, Gemini, Claude, or other AI services. Users must run prompts and paste responses manually.
- **No independent fact verification:** The analyser checks basic response characteristics. It does not verify whether claims, statistics, dates, or URLs are accurate.
- **No source credibility verification:** Detecting a URL does not establish that a source is trustworthy or relevant.
- **Browser-based storage:** Saved reports are stored locally in the browser using LocalStorage. They are not synchronised across devices or stored on a server.
- **Storage limitations:** Browser storage availability and capacity depend on the user's browser and settings. Clearing browser data may remove saved reports.

FlowPilot is designed to support structured research workflows and human review, not to replace independent research, source checking, or critical judgement.

## Project Status

The current version includes the core prompt-generation, response-analysis, report-management, and export workflows. It is a frontend-only application built with HTML, CSS, and JavaScript.