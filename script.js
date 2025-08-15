const themeSwitch = document.getElementById('theme-switch');
const body = document.body;
const objective = document.getElementById('objetivo');
const persona = document.getElementById('persona');
const context = document.getElementById('contexto');
const task = document.getElementById('tarea');
const constraints = document.getElementById('constraints');
const example = document.getElementById('ejemplo');
const generatedPrompt = document.getElementById('generated-prompt');
const openButton = document.getElementById('open-button');
const copyButton = document.getElementById('copy-button');
const saveButton = document.getElementById('save-button');
const resetButton = document.getElementById('reset-button');

const promptSections = {
    '## Objetivo': objective,
    '## Persona': persona,
    '## Contexto': context,
    '## Tarea': task,
    '## Constraints': constraints,
    '## Ejemplo': example,
};

function updateGeneratedPrompt() {
    let prompt = '';
    for (const [title, element] of Object.entries(promptSections)) {
        if (element.value.trim() !== '') {
            prompt += `${title}\n${element.value.trim()}\n\n`;
        }
    }
    generatedPrompt.value = prompt.trim();
}

function resetAll() {
    for (const element of Object.values(promptSections)) {
        element.value = '';
    }
    updateGeneratedPrompt();
}

function parsePrompt(text) {
    resetAll();
    const sections = text.split(/\n## /).map(s => s.trim());
    for (const section of sections) {
        const [title, ...contentParts] = section.split(/\n/);
        const content = contentParts.join('\n');
        const fullTitle = `## ${title.replace(/## /g, '')}`;
        if (promptSections[fullTitle]) {
            promptSections[fullTitle].value = content;
        }
    }
    updateGeneratedPrompt();
}

function generateSlug(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[\s_]+/g, '-') 
        .replace(/[^a-z0-9-]/g, '')
        .substring(0, 50) || 'prompt'; 
}

Object.values(promptSections).forEach(element => {
    element.addEventListener('input', updateGeneratedPrompt);
});

themeSwitch.addEventListener('change', () => {
    body.classList.toggle('dark-mode');
});

openButton.addEventListener('click', async () => {
    if (window.showOpenFilePicker) {
        try {
            const [fileHandle] = await window.showOpenFilePicker({
                types: [
                    {
                        description: 'Text Files',
                        accept: { 'text/plain': ['.txt'] },
                    },
                ],
            });
            const file = await fileHandle.getFile();
            const contents = await file.text();
            parsePrompt(contents);
        } catch (err) {
            console.error(err);
        }
    } else {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.txt,text/plain';
        input.onchange = e => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = readerEvent => {
                const content = readerEvent.target.result;
                parsePrompt(content);
            };
            reader.readAsText(file);
        };
        input.click();
    }
});

copyButton.addEventListener('click', () => {
    generatedPrompt.select();
    document.execCommand('copy');
});

saveButton.addEventListener('click', async () => {
    const promptText = generatedPrompt.value;
    if (!promptText) return;

    const suggestedTitle = objective.value.trim() || task.value.trim();
    const filename = generateSlug(suggestedTitle) + '.txt';

    if (window.showSaveFilePicker) {
        try {
            const handle = await window.showSaveFilePicker({
                suggestedName: filename,
                types: [{
                    description: 'Text Files',
                    accept: { 'text/plain': ['.txt'] },
                }],
            });
            const writable = await handle.createWritable();
            await writable.write(promptText);
            await writable.close();
        } catch (err) {
            console.error(err);
        }
    } else {
        const blob = new Blob([promptText], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
        URL.revokeObjectURL(a.href);
    }
});

resetButton.addEventListener('click', resetAll);

updateGeneratedPrompt();



