// Default tasks
const DEFAULT_TASKS = [
    "Drink only water for first 60-90 minutes",
    "Drink \"Ryse\"",
    "Limit Coffee intake to 2 cups",
    "Take AM vitamins w/ 5G Creatine",
    "Drink Whey Protein",
    "Drink Ensure Protein",
    "Workout",
    "Walk the dog",
    "Avoid alcohol",
    "Avoid added sugars",
    "Take PM vitamins w/ 5G Creatine"
];

// Storage keys
const STORAGE_KEYS = {
    TASKS: 'dailyChecklist_tasks',
    COMPLETED: 'dailyChecklist_completed',
    LAST_RESET: 'dailyChecklist_lastReset'
};

// State
let tasks = [];
let completedTasks = new Set();

// Initialize app
function init() {
    loadData();
    checkForMidnightReset();
    renderChecklist();
    updateProgress();
    updateResetInfo();
    attachEventListeners();

    // Check for reset every minute
    setInterval(checkForMidnightReset, 60000);
}

// Load data from localStorage
function loadData() {
    const savedTasks = localStorage.getItem(STORAGE_KEYS.TASKS);
    tasks = savedTasks ? JSON.parse(savedTasks) : DEFAULT_TASKS;

    const savedCompleted = localStorage.getItem(STORAGE_KEYS.COMPLETED);
    completedTasks = savedCompleted ? new Set(JSON.parse(savedCompleted)) : new Set();
}

// Save data to localStorage
function saveData() {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify([...completedTasks]));
    localStorage.setItem(STORAGE_KEYS.LAST_RESET, new Date().toDateString());
}

// Check if we need to reset for a new day
function checkForMidnightReset() {
    const lastReset = localStorage.getItem(STORAGE_KEYS.LAST_RESET);
    const today = new Date().toDateString();

    if (lastReset !== today) {
        resetDay();
    }
}

// Reset the day
function resetDay() {
    completedTasks.clear();
    saveData();
    renderChecklist();
    updateProgress();
    updateResetInfo();
}

// Render the checklist
function renderChecklist() {
    const checklistEl = document.getElementById('checklist');
    checklistEl.innerHTML = '';

    tasks.forEach((task, index) => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item' + (completedTasks.has(index) ? ' completed' : '');
        taskItem.innerHTML = `
            <div class="checkbox"></div>
            <div class="task-text">${escapeHtml(task)}</div>
        `;

        taskItem.addEventListener('click', () => toggleTask(index));
        checklistEl.appendChild(taskItem);
    });
}

// Toggle task completion
function toggleTask(index) {
    if (completedTasks.has(index)) {
        completedTasks.delete(index);
    } else {
        completedTasks.add(index);
    }

    saveData();
    renderChecklist();
    updateProgress();
}

// Update progress display
function updateProgress() {
    const total = tasks.length;
    const completed = completedTasks.size;
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    document.getElementById('progressText').textContent = `${completed} of ${total} complete`;
    document.getElementById('progressBar').style.width = `${percentage}%`;
}

// Update reset info
function updateResetInfo() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const diff = tomorrow - now;
    const hours = Math.floor(diff / 1000 / 60 / 60);
    const minutes = Math.floor((diff / 1000 / 60) % 60);

    document.getElementById('resetInfo').textContent =
        `Resets in ${hours}h ${minutes}m`;

    // Update every minute
    setTimeout(updateResetInfo, 60000);
}

// Attach event listeners
function attachEventListeners() {
    document.getElementById('editBtn').addEventListener('click', openEditModal);
    document.getElementById('resetBtn').addEventListener('click', confirmReset);
    document.getElementById('closeModal').addEventListener('click', closeEditModal);
    document.getElementById('cancelEdit').addEventListener('click', closeEditModal);
    document.getElementById('saveEdit').addEventListener('click', saveEditedTasks);

    // Close modal on outside click
    document.getElementById('editModal').addEventListener('click', (e) => {
        if (e.target.id === 'editModal') {
            closeEditModal();
        }
    });
}

// Open edit modal
function openEditModal() {
    const modal = document.getElementById('editModal');
    const editor = document.getElementById('taskEditor');

    editor.value = tasks.join('\n');
    modal.classList.add('active');
}

// Close edit modal
function closeEditModal() {
    const modal = document.getElementById('editModal');
    modal.classList.remove('active');
}

// Save edited tasks
function saveEditedTasks() {
    const editor = document.getElementById('taskEditor');
    const newTasks = editor.value
        .split('\n')
        .map(task => task.trim())
        .filter(task => task.length > 0);

    if (newTasks.length === 0) {
        alert('Please add at least one task');
        return;
    }

    // Update tasks
    tasks = newTasks;

    // Remove completed indices that no longer exist
    const validCompleted = new Set();
    completedTasks.forEach(index => {
        if (index < tasks.length) {
            validCompleted.add(index);
        }
    });
    completedTasks = validCompleted;

    saveData();
    renderChecklist();
    updateProgress();
    closeEditModal();
}

// Confirm reset
function confirmReset() {
    if (confirm('Are you sure you want to reset today\'s progress? This will uncheck all tasks.')) {
        resetDay();
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Register service worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed:', err));
    });
}

// Start the app
init();
