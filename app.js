// ATS Resume Screener Application

// Job roles and keywords data
const jobRoles = {
    "Software Development Engineer (SDE)": [
        "Java", "Python", "JavaScript", "C++", "Data Structures", "Algorithms",
        "System Design", "Software Development", "Problem Solving", "Git",
        "API Development", "Agile", "Object-Oriented Programming", "Testing", "Debugging"
    ],
    "Business Analyst": [
        "Requirements Gathering", "Data Analysis", "SQL", "Stakeholder Management",
        "Business Process Modeling", "Agile", "Scrum", "Communication Skills",
        "Problem Solving", "Excel", "Tableau", "Documentation", "Process Improvement", "UAT"
    ],
    "Data Analyst": [
        "SQL", "Python", "R", "Excel", "Tableau", "Power BI", "Data Visualization",
        "Statistical Analysis", "Data Cleaning", "Data Mining", "ETL", "Machine Learning",
        "Pandas", "NumPy", "Communication Skills"
    ],
    "Cloud Engineer": [
        "AWS", "Azure", "GCP", "Kubernetes", "Docker", "Terraform", "CloudFormation",
        "Linux", "Networking", "DevOps", "CI/CD", "Python", "Bash", "Security",
        "IAM", "Monitoring"
    ],
    "Software Developer": [
        "Programming", "JavaScript", "Python", "Java", "HTML", "CSS", "React",
        "Node.js", "SQL", "Git", "Problem Solving", "Code Optimization",
        "Software Design", "Testing", "Agile"
    ],
    "Frontend Developer": [
        "HTML", "CSS", "JavaScript", "React", "Angular", "Vue.js", "TypeScript",
        "Responsive Design", "UI/UX", "Git", "Webpack", "RESTful APIs",
        "Cross-browser Compatibility"
    ],
    "Backend Developer": [
        "Python", "Java", "Node.js", "SQL", "NoSQL", "API Development",
        "Microservices", "Database Design", "Authentication", "Security",
        "Docker", "Git", "System Design"
    ],
    "Full Stack Developer": [
        "JavaScript", "React", "Node.js", "Python", "SQL", "MongoDB", "HTML", "CSS",
        "RESTful APIs", "Git", "Agile", "Problem Solving", "Frontend", "Backend"
    ],
    "DevOps Engineer": [
        "CI/CD", "Jenkins", "Docker", "Kubernetes", "Terraform", "Ansible",
        "AWS", "Azure", "Linux", "Bash", "Python", "Monitoring", "Prometheus", "Grafana"
    ],
    "Machine Learning Engineer": [
        "Python", "TensorFlow", "PyTorch", "Scikit-learn", "Machine Learning",
        "Deep Learning", "Neural Networks", "Data Preprocessing", "Model Training",
        "Feature Engineering", "SQL", "Git", "Statistics"
    ]
};

// Application state
let currentScreen = 'landing';
let selectedRole = '';
let selectedKeywords = [];
let uploadedFiles = [];
let analysisResults = [];

// DOM elements
const screens = {
    landing: document.getElementById('landing-screen'),
    roleSelection: document.getElementById('role-selection-screen'),
    upload: document.getElementById('upload-screen'),
    loading: document.getElementById('loading-screen'),
    results: document.getElementById('results-screen')
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    populateJobRoles();
    bindEventListeners();
    showScreen('landing');
}

function populateJobRoles() {
    const roleSelect = document.getElementById('role-select');
    Object.keys(jobRoles).forEach(role => {
        const option = document.createElement('option');
        option.value = role;
        option.textContent = role;
        roleSelect.appendChild(option);
    });
}

function bindEventListeners() {
    // Landing page
    document.getElementById('start-screening-btn').addEventListener('click', () => showScreen('roleSelection'));
    document.getElementById('view-instructions-btn').addEventListener('click', showInstructions);
    
    // Role selection
    document.getElementById('role-select').addEventListener('change', handleRoleSelection);
    document.getElementById('custom-keyword').addEventListener('keypress', handleCustomKeywordEnter);
    document.getElementById('add-keyword-btn').addEventListener('click', addCustomKeyword);
    document.getElementById('continue-upload-btn').addEventListener('click', () => showScreen('upload'));
    
    // Upload screen
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    
    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', handleDragOver);
    dropZone.addEventListener('dragleave', handleDragLeave);
    dropZone.addEventListener('drop', handleFileDrop);
    fileInput.addEventListener('change', handleFileSelect);
    
    document.getElementById('back-to-role-btn').addEventListener('click', () => showScreen('roleSelection'));
    document.getElementById('analyze-resumes-btn').addEventListener('click', analyzeResumes);
    
    // Results screen
    document.getElementById('sort-select').addEventListener('change', handleSortChange);
    document.getElementById('export-results-btn').addEventListener('click', exportResults);
    document.getElementById('adjust-keywords-btn').addEventListener('click', () => showScreen('roleSelection'));
    document.getElementById('new-screening-btn').addEventListener('click', startNewScreening);
    
    // Modals
    document.getElementById('close-instructions').addEventListener('click', () => closeModal('instructions-modal'));
    document.getElementById('close-candidate-modal').addEventListener('click', () => closeModal('candidate-modal'));
    
    // Click outside modal to close
    document.addEventListener('click', handleModalClick);
}

function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
    currentScreen = screenName;
}

function showInstructions() {
    document.getElementById('instructions-modal').classList.add('active');
}

function handleRoleSelection(event) {
    selectedRole = event.target.value;
    if (selectedRole) {
        selectedKeywords = [...jobRoles[selectedRole]];
        displayKeywords();
        document.getElementById('keywords-section').classList.remove('hidden');
        document.getElementById('continue-upload-btn').disabled = false;
    } else {
        document.getElementById('keywords-section').classList.add('hidden');
        document.getElementById('continue-upload-btn').disabled = true;
    }
}

function displayKeywords() {
    const container = document.getElementById('keywords-container');
    container.innerHTML = '';
    
    selectedKeywords.forEach(keyword => {
        const tag = document.createElement('div');
        tag.className = 'keyword-tag';
        tag.innerHTML = `
            <span>${keyword}</span>
            <button class="remove-keyword" onclick="removeKeyword('${keyword}')">&times;</button>
        `;
        container.appendChild(tag);
    });
}

function removeKeyword(keyword) {
    selectedKeywords = selectedKeywords.filter(k => k !== keyword);
    displayKeywords();
}

function handleCustomKeywordEnter(event) {
    if (event.key === 'Enter') {
        addCustomKeyword();
    }
}

function addCustomKeyword() {
    const input = document.getElementById('custom-keyword');
    const keyword = input.value.trim();
    
    if (keyword && !selectedKeywords.includes(keyword)) {
        selectedKeywords.push(keyword);
        displayKeywords();
        input.value = '';
    }
}

function handleDragOver(event) {
    event.preventDefault();
    event.currentTarget.classList.add('dragover');
}

function handleDragLeave(event) {
    event.preventDefault();
    event.currentTarget.classList.remove('dragover');
}

function handleFileDrop(event) {
    event.preventDefault();
    event.currentTarget.classList.remove('dragover');
    const files = Array.from(event.dataTransfer.files);
    processFiles(files);
}

function handleFileSelect(event) {
    const files = Array.from(event.target.files);
    processFiles(files);
}

function processFiles(files) {
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    
    files.forEach(file => {
        if (validTypes.includes(file.type) || file.name.toLowerCase().endsWith('.pdf') || 
            file.name.toLowerCase().endsWith('.docx') || file.name.toLowerCase().endsWith('.txt')) {
            uploadedFiles.push({
                id: Date.now() + Math.random(),
                file: file,
                name: file.name,
                size: formatFileSize(file.size)
            });
        }
    });
    
    displayUploadedFiles();
    updateAnalyzeButton();
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function displayUploadedFiles() {
    const filesHeader = document.querySelector('.files-header');
    const filesList = document.getElementById('files-list');
    const filesCount = document.getElementById('files-count');
    
    if (uploadedFiles.length > 0) {
        filesHeader.classList.remove('hidden');
        filesCount.textContent = `${uploadedFiles.length} resumes uploaded`;
        
        filesList.innerHTML = uploadedFiles.map(fileData => `
            <div class="file-item">
                <div class="file-info">
                    <div class="file-icon">📄</div>
                    <div class="file-details">
                        <div class="file-name">${fileData.name}</div>
                        <div class="file-size">${fileData.size}</div>
                    </div>
                </div>
                <button class="file-remove" onclick="removeFile('${fileData.id}')">&times;</button>
            </div>
        `).join('');
    } else {
        filesHeader.classList.add('hidden');
        filesList.innerHTML = '';
    }
}

function removeFile(fileId) {
    uploadedFiles = uploadedFiles.filter(f => f.id != fileId);
    displayUploadedFiles();
    updateAnalyzeButton();
}

function updateAnalyzeButton() {
    document.getElementById('analyze-resumes-btn').disabled = uploadedFiles.length === 0;
}

async function analyzeResumes() {
    if (uploadedFiles.length === 0) return;
    
    showScreen('loading');
    analysisResults = [];
    
    const progressBar = document.getElementById('loading-progress-bar');
    const statusText = document.getElementById('loading-status');
    
    for (let i = 0; i < uploadedFiles.length; i++) {
        const fileData = uploadedFiles[i];
        const progress = ((i + 1) / uploadedFiles.length) * 100;
        
        progressBar.style.width = `${progress}%`;
        statusText.textContent = `Analyzing ${fileData.name}...`;
        
        try {
            const text = await extractTextFromFile(fileData.file);
            const analysis = analyzeResumeText(text, fileData.name);
            analysisResults.push(analysis);
            
            // Simulate processing time
            await new Promise(resolve => setTimeout(resolve, 500));
        } catch (error) {
            console.error('Error analyzing file:', fileData.name, error);
        }
    }
    
    // Sort results by score
    analysisResults.sort((a, b) => b.score - a.score);
    
    statusText.textContent = 'Analysis complete!';
    
    setTimeout(() => {
        displayResults();
        showScreen('results');
    }, 1000);
}

async function extractTextFromFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(event) {
            const text = event.target.result;
            // Simple text extraction - in a real app, you'd use specialized libraries
            resolve(text);
        };
        reader.onerror = reject;
        
        if (file.type === 'text/plain') {
            reader.readAsText(file);
        } else {
            // For PDF and DOCX, we'll treat as text for this demo
            // In production, you'd use pdf.js or docx libraries
            reader.readAsText(file);
        }
    });
}

function analyzeResumeText(text, fileName) {
    const lowerText = text.toLowerCase();
    const matchedKeywords = [];
    const keywordFrequency = {};
    
    selectedKeywords.forEach(keyword => {
        const lowerKeyword = keyword.toLowerCase();
        const regex = new RegExp(`\\b${lowerKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
        const matches = text.match(regex);
        const count = matches ? matches.length : 0;
        
        if (count > 0) {
            matchedKeywords.push(keyword);
            keywordFrequency[keyword] = count;
        }
    });
    
    const missingKeywords = selectedKeywords.filter(k => !matchedKeywords.includes(k));
    
    // Calculate score
    const baseScore = (matchedKeywords.length / selectedKeywords.length) * 100;
    let bonusScore = 0;
    
    Object.values(keywordFrequency).forEach(count => {
        if (count > 1) {
            bonusScore += Math.min((count - 1) * 2, 10); // Max 10 bonus points per keyword
        }
    });
    
    const finalScore = Math.min(Math.round(baseScore + bonusScore), 100);
    
    return {
        fileName: fileName,
        score: finalScore,
        matchedKeywords: matchedKeywords,
        missingKeywords: missingKeywords,
        keywordFrequency: keywordFrequency,
        matchedCount: matchedKeywords.length,
        totalKeywords: selectedKeywords.length
    };
}

function displayResults() {
    displayTopCandidates();
    displayAllCandidates();
}

function displayTopCandidates() {
    const container = document.getElementById('top-candidates');
    const top3 = analysisResults.slice(0, 3);
    const badges = ['🥇 1st Place', '🥈 2nd Place', '🥉 3rd Place'];
    const rankClasses = ['rank-1', 'rank-2', 'rank-3'];
    
    container.innerHTML = top3.map((candidate, index) => `
        <div class="candidate-card ${rankClasses[index]}">
            <div class="rank-badge">${badges[index]}</div>
            <div class="candidate-name">${candidate.fileName}</div>
            <div class="candidate-score">${candidate.score}%</div>
            <div class="score-progress">
                <div class="score-progress-bar" style="width: ${candidate.score}%"></div>
            </div>
            <button class="btn btn--primary" onclick="showCandidateDetails('${candidate.fileName}')">
                View Details
            </button>
        </div>
    `).join('');
}

function displayAllCandidates() {
    const tbody = document.getElementById('candidates-table-body');
    
    tbody.innerHTML = analysisResults.map((candidate, index) => `
        <tr>
            <td class="rank-cell">#${index + 1}</td>
            <td>${candidate.fileName}</td>
            <td class="score-cell">${candidate.score}%</td>
            <td class="keywords-count">${candidate.matchedCount}/${candidate.totalKeywords}</td>
            <td>
                <button class="btn btn--sm btn--outline" onclick="showCandidateDetails('${candidate.fileName}')">
                    View Details
                </button>
            </td>
        </tr>
    `).join('');
}

function handleSortChange(event) {
    const sortBy = event.target.value;
    
    if (sortBy === 'score') {
        analysisResults.sort((a, b) => b.score - a.score);
    } else if (sortBy === 'name') {
        analysisResults.sort((a, b) => a.fileName.localeCompare(b.fileName));
    }
    
    displayAllCandidates();
}

function showCandidateDetails(fileName) {
    const candidate = analysisResults.find(c => c.fileName === fileName);
    if (!candidate) return;
    
    const modal = document.getElementById('candidate-modal');
    const title = document.getElementById('candidate-modal-title');
    const score = document.getElementById('candidate-score-value');
    const matchedList = document.getElementById('matched-keywords-list');
    const missingList = document.getElementById('missing-keywords-list');
    const frequencyList = document.getElementById('keyword-frequency-list');
    const recommendations = document.getElementById('interview-recommendations');
    
    title.textContent = candidate.fileName;
    score.textContent = `${candidate.score}%`;
    
    // Matched keywords
    matchedList.innerHTML = candidate.matchedKeywords.map(keyword => 
        `<span class="keyword-tag-matched">${keyword}</span>`
    ).join('');
    
    // Missing keywords
    missingList.innerHTML = candidate.missingKeywords.map(keyword => 
        `<span class="keyword-tag-missing">${keyword}</span>`
    ).join('');
    
    // Keyword frequency
    frequencyList.innerHTML = Object.entries(candidate.keywordFrequency).map(([keyword, count]) => 
        `<div class="frequency-item">
            <span class="frequency-keyword">${keyword}</span>
            <span class="frequency-count">${count}x</span>
        </div>`
    ).join('');
    
    // Recommendations
    if (candidate.missingKeywords.length > 0) {
        const missingText = candidate.missingKeywords.slice(0, 5).join(', ');
        recommendations.textContent = `Consider asking about: ${missingText}${candidate.missingKeywords.length > 5 ? ' and others' : ''}.`;
    } else {
        recommendations.textContent = 'Excellent match! This candidate has all the required keywords.';
    }
    
    modal.classList.add('active');
}

function exportResults() {
    const headers = ['Rank', 'Candidate Name', 'Match Score (%)', 'Matched Keywords', 'Missing Keywords'];
    const csvContent = [headers.join(',')];
    
    analysisResults.forEach((candidate, index) => {
        const row = [
            index + 1,
            `"${candidate.fileName}"`,
            candidate.score,
            `"${candidate.matchedKeywords.join('; ')}"`,
            `"${candidate.missingKeywords.join('; ')}"`
        ];
        csvContent.push(row.join(','));
    });
    
    const blob = new Blob([csvContent.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume-analysis-${selectedRole.replace(/\s+/g, '-').toLowerCase()}-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

function startNewScreening() {
    // Reset state
    selectedRole = '';
    selectedKeywords = [];
    uploadedFiles = [];
    analysisResults = [];
    
    // Reset forms
    document.getElementById('role-select').value = '';
    document.getElementById('keywords-section').classList.add('hidden');
    document.getElementById('continue-upload-btn').disabled = true;
    document.getElementById('analyze-resumes-btn').disabled = true;
    
    // Clear file input
    document.getElementById('file-input').value = '';
    displayUploadedFiles();
    
    // Show landing screen
    showScreen('landing');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function handleModalClick(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}

// Global functions for onclick handlers
window.removeKeyword = removeKeyword;
window.removeFile = removeFile;
window.showCandidateDetails = showCandidateDetails;