document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('lpForm');
    const previewContainer = document.getElementById('previewContainer');
    const emptyState = document.getElementById('emptyState');
    const loadingState = document.getElementById('loadingState');
    const resultContent = document.getElementById('resultContent');

    // --- Export Logic ---
    const copyBtn = document.getElementById('copyBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    // updateExportButtons moved below


    copyBtn.addEventListener('click', () => {
        const content = resultContent.innerHTML;
        navigator.clipboard.writeText(content).then(() => {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = 'Copied!';
            setTimeout(() => copyBtn.innerHTML = originalText, 2000);
        });
    });

    downloadBtn.addEventListener('click', () => {
        const content = resultContent.innerHTML;
        const fullHTML = `
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated LP</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>body { font-family: 'Outfit', sans-serif; }</style>
</head>
<body>
    ${content}
</body>
</html>`;
        const blob = new Blob([fullHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ikami_special_lp.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // --- Input Persistence ---
    const inputsToSave = ['provider', 'contentType', 'colorTheme', 'apiKey', 'userName', 'serviceName', 'targetAudience', 'userHistory'];

    function saveInputs() {
        inputsToSave.forEach(id => {
            const el = document.getElementById(id);
            if (el) localStorage.setItem('input_' + id, el.value);
        });
    }

    function loadInputs() {
        inputsToSave.forEach(id => {
            const el = document.getElementById(id);
            const saved = localStorage.getItem('input_' + id);
            if (el && saved) el.value = saved;
        });
    }

    // Add event listeners for auto-save
    inputsToSave.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', saveInputs);
            el.addEventListener('change', saveInputs);
        }
    });

    // Initialize moved to bottom



    // --- Admin: Prompt Management ---
    const togglePromptsBtn = document.getElementById('togglePromptsBtn');
    const promptSettings = document.getElementById('promptSettings');
    const promptLead = document.getElementById('promptLead');
    const promptSales = document.getElementById('promptSales');
    const promptMail = document.getElementById('promptMail');
    const savePromptsBtn = document.getElementById('savePromptsBtn');
    const resetPromptsBtn = document.getElementById('resetPromptsBtn');

    // Default Prompts
    const defaultPrompts = {
        lead_lp: `You are an expert copywriter. Generate a **Lead Generation Landing Page** (Opt-in Page).
{{baseInfo}}

**Goal**: Get the user to sign up for a freebie/newsletter/webinar.
**Tone**: High curiosity, empathetic, exciting.

**Structure**:
1. **Headline**: High promise, curiosity-driven.
2. **Subheadline**: Clarify the promise.
3. **The Problem**: Briefly touch on the pain point.
4. **The Solution (Freebie)**: Introduce the free offer (create a catchy name for it).
5. **Bullets**: 3-5 fascinating things they will learn/get.
6. **Bio**: Short credibility builder based on history.
7. **CTA**: "Get Instant Access" type button.

**Output**: HTML (TailwindCSS). No <html>/<body> tags.`,

        sales_lp: `You are an expert copywriter. Generate a **Sales Landing Page**.
{{baseInfo}}

**Goal**: Sell the main product/service.
**Tone**: Professional, persuasive, authoritative yet relatable.

**Structure**:
1. **Hero**: Big promise headline.
2. **The Struggle (Story)**: Deep dive into the "Personal History" to build rapport. "I was just like you..."
3. **The Epiphany**: The turning point in the story.
4. **The Solution**: Introduce {{service}}.
5. **Benefits**: Deep benefits (not just features).
6. **Social Proof**: (Placeholder testimonials).
7. **Offer Stack**: What exactly do they get?
8. **Guarantee**: Risk reversal.
9. **CTA**: "Buy Now" / "Enroll Now".

**Output**: HTML (TailwindCSS). No <html>/<body> tags.`,

        step_mail: `You are an expert email marketer. Generate a **3-Part Step Mail Sequence**.
{{baseInfo}}

**Goal**: Nurture the lead and sell the service.
**Output Format**: HTML, but styled as a clean email preview (white background, narrow container).

**Sequence**:
1. **Email 1 (The Welcome)**: Welcome them, deliver the freebie (implied), and hint at the backstory.
2. **Email 2 (The Story)**: Tell the "Personal History" in detail. Connect it to the user's pain.
3. **Email 3 (The Offer)**: Transition from the story to the solution ({{service}}). Hard sell.

**Output**: HTML (TailwindCSS). Use a container for each email with a subject line header.`
    };

    // Load Prompts
    function loadPrompts() {
        promptLead.value = localStorage.getItem('prompt_lead_lp') || defaultPrompts.lead_lp;
        promptSales.value = localStorage.getItem('prompt_sales_lp') || defaultPrompts.sales_lp;
        promptMail.value = localStorage.getItem('prompt_step_mail') || defaultPrompts.step_mail;
    }

    // Save Prompts
    savePromptsBtn.addEventListener('click', () => {
        localStorage.setItem('prompt_lead_lp', promptLead.value);
        localStorage.setItem('prompt_sales_lp', promptSales.value);
        localStorage.setItem('prompt_step_mail', promptMail.value);
        alert('Prompts saved!');
    });

    // Reset Prompts
    resetPromptsBtn.addEventListener('click', () => {
        if (confirm('Reset all prompts to default?')) {
            localStorage.removeItem('prompt_lead_lp');
            localStorage.removeItem('prompt_sales_lp');
            localStorage.removeItem('prompt_step_mail');
            loadPrompts();
        }
    });

    // Toggle UI
    togglePromptsBtn.addEventListener('click', () => {
        promptSettings.classList.toggle('hidden');
    });

    // Initialize
    loadPrompts();

    // --- View Toggle Logic ---
    const desktopViewBtn = document.getElementById('desktopViewBtn');
    const mobileViewBtn = document.getElementById('mobileViewBtn');
    const toggleCodeBtn = document.getElementById('toggleCodeBtn');
    const codeContent = document.getElementById('codeContent');
    let isCodeView = false;

    desktopViewBtn.addEventListener('click', () => {
        previewContainer.classList.remove('max-w-[375px]', 'mx-auto', 'border-x', 'border-white/20');
        previewContainer.classList.add('w-full');
        desktopViewBtn.classList.replace('bg-slate-800', 'bg-slate-600'); // Active style (approx)
        desktopViewBtn.classList.add('text-white');
        desktopViewBtn.classList.remove('text-slate-400');

        mobileViewBtn.classList.replace('bg-slate-600', 'bg-slate-800'); // Inactive
        mobileViewBtn.classList.remove('text-white');
        mobileViewBtn.classList.add('text-slate-400');
    });

    mobileViewBtn.addEventListener('click', () => {
        previewContainer.classList.add('max-w-[375px]', 'mx-auto', 'border-x', 'border-white/20');
        previewContainer.classList.remove('w-full');

        mobileViewBtn.classList.replace('bg-slate-800', 'bg-slate-600'); // Active
        mobileViewBtn.classList.add('text-white');
        mobileViewBtn.classList.remove('text-slate-400');

        desktopViewBtn.classList.replace('bg-slate-600', 'bg-slate-800'); // Inactive
        desktopViewBtn.classList.remove('text-white');
        desktopViewBtn.classList.add('text-slate-400');
    });

    toggleCodeBtn.addEventListener('click', () => {
        isCodeView = !isCodeView;
        if (isCodeView) {
            // Switch to Code
            resultContent.classList.add('hidden');
            codeContent.classList.remove('hidden');
            codeContent.textContent = resultContent.innerHTML; // Sync content
            toggleCodeBtn.querySelector('span').textContent = 'Preview';
            toggleCodeBtn.classList.add('bg-blue-600');
        } else {
            // Switch to Preview
            codeContent.classList.add('hidden');
            resultContent.classList.remove('hidden');
            toggleCodeBtn.querySelector('span').textContent = 'Code';
            toggleCodeBtn.classList.remove('bg-blue-600');
        }
    });


    function updateExportButtons(hasContent) {
        if (hasContent) {
            copyBtn.classList.remove('hidden');
            downloadBtn.classList.remove('hidden');
            toggleCodeBtn.classList.remove('hidden');
        } else {
            copyBtn.classList.add('hidden');
            downloadBtn.classList.add('hidden');
            toggleCodeBtn.classList.add('hidden');
        }
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        saveInputs(); // Save on submit too

        // 1. Get values
        const provider = document.getElementById('provider').value;
        const apiKey = document.getElementById('apiKey').value;
        const userName = document.getElementById('userName').value;
        const serviceName = document.getElementById('serviceName').value;
        const targetAudience = document.getElementById('targetAudience').value;
        const userHistory = document.getElementById('userHistory').value;
        const colorTheme = document.getElementById('colorTheme').value;

        if (!apiKey) {
            alert('Please enter your API Key.');
            return;
        }

        // 2. Show loading state
        emptyState.classList.add('hidden');
        resultContent.classList.add('hidden');
        loadingState.classList.remove('hidden');
        updateExportButtons(false);

        try {
            // 3. Call API based on provider
            let generatedHTML = '';

            if (provider === 'gemini') {
                generatedHTML = await callGeminiAPI(apiKey, userName, serviceName, targetAudience, userHistory, colorTheme);
            } else if (provider === 'openai') {
                generatedHTML = await callOpenAIAPI(apiKey, userName, serviceName, targetAudience, userHistory, colorTheme);
            } else if (provider === 'claude') {
                generatedHTML = await callClaudeAPI(apiKey, userName, serviceName, targetAudience, userHistory, colorTheme);
            } else if (provider === 'manus') {
                generatedHTML = await callManusAPI(apiKey, userName, serviceName, targetAudience, userHistory, colorTheme);
            }

            // 4. Display Result
            resultContent.innerHTML = generatedHTML;
            loadingState.classList.add('hidden');
            resultContent.classList.remove('hidden');
            updateExportButtons(true);

        } catch (error) {
            console.error('Generation failed:', error);
            loadingState.classList.add('hidden');
            emptyState.classList.remove('hidden');
            alert('Generation failed: ' + error.message);
            updateExportButtons(false);
        }
    });

    // --- Prompt Construction ---
    function createPrompt(type, name, service, target, history, theme) {
        let themeColors = '';
        if (theme === 'blue') themeColors = 'Use Blue/Slate/Cyan colors (bg-slate-900, text-blue-500, etc). Modern, Tech vibe.';
        else if (theme === 'warm') themeColors = 'Use Orange/Red/Amber colors (bg-orange-50, text-orange-600, etc). Friendly, Energetic vibe.';
        else if (theme === 'luxury') themeColors = 'Use Black/Gold/Zinc colors (bg-black, text-yellow-500, etc). Premium, High-end vibe.';
        else if (theme === 'trust') themeColors = 'Use Emerald/Teal/White colors (bg-emerald-50, text-emerald-700, etc). Calm, Professional vibe.';

        const baseInfo = `
            - **Name/Brand**: ${name}
            - **Service**: ${service}
            - **Target Audience**: ${target}
            - **Personal History**: ${history}
            - **Color Theme**: ${themeColors}
        `;

        // Get template from UI (which reflects localStorage or default)
        let template = '';
        if (type === 'lead_lp') template = promptLead.value;
        else if (type === 'sales_lp') template = promptSales.value;
        else if (type === 'step_mail') template = promptMail.value;

        // Replace placeholders
        return template
            .replace('{{baseInfo}}', baseInfo)
            .replace('{{service}}', service);
    }

    // --- Gemini API ---
    async function callGeminiAPI(apiKey, name, service, target, history, theme) {
        const type = document.getElementById('contentType').value;
        const prompt = createPrompt(type, name, service, target, history, theme);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Gemini API request failed');
        }

        const data = await response.json();
        let text = data.candidates[0].content.parts[0].text;
        return cleanOutput(text);
    }

    // --- OpenAI API ---
    async function callOpenAIAPI(apiKey, name, service, target, history, theme) {
        const type = document.getElementById('contentType').value;
        const prompt = createPrompt(type, name, service, target, history, theme);
        const url = 'https://api.openai.com/v1/chat/completions';

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-4o',
                messages: [
                    { role: 'system', content: 'You are a helpful assistant that generates HTML.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'OpenAI API request failed');
        }

        const data = await response.json();
        let text = data.choices[0].message.content;
        return cleanOutput(text);
    }

    // --- Claude API ---
    async function callClaudeAPI(apiKey, name, service, target, history, theme) {
        const type = document.getElementById('contentType').value;
        const prompt = createPrompt(type, name, service, target, history, theme);
        const url = 'https://api.anthropic.com/v1/messages';

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
                'content-type': 'application/json',
                'anthropic-dangerously-allow-browser-usage': 'true' // Required for client-side calls
            },
            body: JSON.stringify({
                model: 'claude-3-5-sonnet-20240620',
                max_tokens: 4096,
                messages: [
                    { role: 'user', content: prompt }
                ]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Claude API request failed');
        }

        const data = await response.json();
        let text = data.content[0].text;
        return cleanOutput(text);
    }

    // --- Manus API (OpenAI Compatible) ---
    async function callManusAPI(apiKey, name, service, target, history, theme) {
        const type = document.getElementById('contentType').value;
        const prompt = createPrompt(type, name, service, target, history, theme);
        // Assuming Manus uses an OpenAI-compatible endpoint.
        // NOTE: You might need to change the URL if Manus has a specific base URL.
        // For now, we will use a placeholder URL or prompt the user if we knew it.
        // Since I don't have the exact Manus URL, I'll assume it might be a local or specific proxy.
        // *Self-correction*: If "Manus" is a specific tool the user has, they might expect a specific URL.
        // I will use a generic placeholder URL that the user might need to edit in code,
        // OR I will add a prompt to ask for the Base URL if it's not standard.
        // Let's try to use a common pattern or just fail gracefully if URL is wrong.
        // Actually, let's assume it's another OpenAI compatible service.

        // For this demo, I will treat it exactly like OpenAI but maybe allow a custom URL in the future.
        // Let's use a placeholder URL that clearly indicates it needs to be set, or default to OpenAI's structure if they are just proxying.

        // If "Manus" refers to "Manus AI" (if it exists as a public API), I'd use that.
        // Given I don't have the URL, I will use a placeholder and alert the user.

        // BETTER APPROACH: Use OpenAI structure but let's assume the user might want to change the URL.
        // For now, I'll point it to a placeholder localhost or similar, OR just use OpenAI's logic
        // but with a different model name if that's what Manus implies.

        // Let's assume the user meant "Manual" or it's a specific API.
        // I'll implement it as a generic OpenAI-compatible request where I might need a Base URL.
        // To be safe, I'll stick to OpenAI logic but with a comment.

        // Placeholder: Replace with actual Manus API endpoint
        const url = 'https://api.manus.ai/v1/chat/completions'; // Example guess

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'manus-1', // Example model
                messages: [
                    { role: 'system', content: 'You are a helpful assistant.' },
                    { role: 'user', content: prompt }
                ]
            })
        });

        if (!response.ok) {
            throw new Error('Manus API request failed. Please check the endpoint in script.js');
        }

        const data = await response.json();
        let text = data.choices[0].message.content;
        return cleanOutput(text);
    }

    function cleanOutput(text) {
        return text.replace(/```html/g, '').replace(/```/g, '');
    }

    // Initialize
    loadInputs();
    loadPrompts();

});
