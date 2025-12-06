        class ProfessionalHealthAI {
            constructor() {
                this.isDarkMode = localStorage.getItem('darkMode') === 'true';
                this.currentLanguage = localStorage.getItem('language') || 'vn';
                this.initializeProfessionalFeatures();
            }

            initializeProfessionalFeatures() {
                this.initializeTheme();
                this.initializeLanguage();
                this.initializeDashboard();
                this.initializeSkeletonLoading();
                this.initializeProfessionalEventListeners();
            }

            initializeTheme() {
                if (this.isDarkMode) {
                    document.body.classList.add('dark-mode');
                    document.getElementById('themeToggle').innerHTML = '<i class="fas fa-sun"></i>';
                }
                
                document.getElementById('themeToggle').addEventListener('click', () => {
                    this.toggleTheme();
                });
            }

            toggleTheme() {
                this.isDarkMode = !this.isDarkMode;
                document.body.classList.toggle('dark-mode', this.isDarkMode);
                localStorage.setItem('darkMode', this.isDarkMode);
                
                const icon = this.isDarkMode ? 'sun' : 'moon';
                document.getElementById('themeToggle').innerHTML = `<i class="fas fa-${icon}"></i>`;
            }

            initializeLanguage() {
                document.getElementById('languageBtn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    document.getElementById('languageDropdown').classList.toggle('show');
                });

                document.querySelectorAll('.language-option').forEach(option => {
                    option.addEventListener('click', (e) => {
                        this.currentLanguage = e.target.dataset.lang;
                        localStorage.setItem('language', this.currentLanguage);
                        document.getElementById('languageDropdown').classList.remove('show');
                        this.updateLanguageUI();
                    });
                });

                document.addEventListener('click', () => {
                    document.getElementById('languageDropdown').classList.remove('show');
                });

                this.updateLanguageUI();
            }

            updateLanguageUI() {
                const languageText = {
                    'vn': 'VN',
                    'en': 'EN', 
                    'fr': 'FR'
                };
                document.getElementById('languageBtn').innerHTML = 
                    `<i class="fas fa-globe"></i> ${languageText[this.currentLanguage]}`;
            }

            initializeDashboard() {
                this.simulateRealTimeData();
                setInterval(() => this.updateDashboardData(), 5000);
            }

            simulateRealTimeData() {
                const healthScore = 85 + Math.floor(Math.random() * 10);
                const steps = 8000 + Math.floor(Math.random() * 1000);
                const sleep = 7 + Math.random() * 1.5;
                const calories = 1800 + Math.floor(Math.random() * 200);

                document.getElementById('healthScore').textContent = healthScore;
                document.getElementById('stepsCount').textContent = steps.toLocaleString();
                document.getElementById('sleepHours').textContent = sleep.toFixed(1);
                document.getElementById('calories').textContent = calories.toLocaleString();
            }

            updateDashboardData() {
                this.animateValue('healthScore', 85, 95, 1000);
                this.animateValue('stepsCount', 8000, 9000, 1000);
                this.animateValue('sleepHours', 7.0, 7.8, 1000);
                this.animateValue('calories', 1800, 2000, 1000);
            }

            animateValue(id, start, end, duration) {
                const obj = document.getElementById(id);
                let startTimestamp = null;
                const step = (timestamp) => {
                    if (!startTimestamp) startTimestamp = timestamp;
                    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                    const value = Math.floor(progress * (end - start) + start);
                    obj.textContent = id === 'sleepHours' ? value.toFixed(1) : value.toLocaleString();
                    if (progress < 1) {
                        window.requestAnimationFrame(step);
                    }
                };
                window.requestAnimationFrame(step);
            }

            initializeSkeletonLoading() {
                document.querySelectorAll('.skeleton').forEach(skeleton => {
                    setTimeout(() => {
                        skeleton.style.animation = 'none';
                    }, 1500);
                });
            }

            initializeProfessionalEventListeners() {
                document.querySelectorAll('.payment-method').forEach(method => {
                    method.addEventListener('click', () => {
                        document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('active'));
                        method.classList.add('active');
                    });
                });

                document.querySelectorAll('.export-buttons .btn').forEach(btn => {
                    btn.addEventListener('click', () => {
                        this.showExportSuccess(btn.textContent.trim());
                    });
                });

                document.querySelectorAll('.doctor-card .btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        this.scheduleAppointment(e.target.closest('.doctor-card').querySelector('h4').textContent);
                    });
                });
            }

            showExportSuccess(format) {
                alert(`Báo cáo ${format} đã được xuất thành công và sẽ được tải xuống trong giây lát.`);
            }

            scheduleAppointment(doctorName) {
                const date = new Date();
                date.setDate(date.getDate() + 2);
                const formattedDate = date.toLocaleDateString('vi-VN');
                
                alert(`Đã đặt lịch hẹn với ${doctorName} vào ngày ${formattedDate}. Bạn sẽ nhận được email xác nhận.`);
            }

            generateHealthReport() {
                const report = {
                    timestamp: new Date().toISOString(),
                    healthScore: document.getElementById('healthScore').textContent,
                    metrics: {
                        bloodPressure: '120/80',
                        bloodSugar: '95 mg/dL',
                        bmi: '22.5',
                        heartRate: '72 BPM'
                    },
                    recommendations: [
                        'Duy trì hoạt động thể chất hàng ngày',
                        'Tiếp tục chế độ ăn uống lành mạnh',
                        'Theo dõi huyết áp định kỳ',
                        'Ngủ đủ 7-8 giờ mỗi đêm'
                    ]
                };
                
                return report;
            }
        }

        class ChatbotDoctor {
            constructor() {
                this.isOpen = false;
                this.conversationHistory = [];
                this.initializeChatbot();
            }

            initializeChatbot() {
                document.getElementById('chatbotToggle').addEventListener('click', () => this.toggleChatbot());
                document.getElementById('sendMessageBtn').addEventListener('click', () => this.sendMessage());
                document.getElementById('chatbotInput').addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.sendMessage();
                });

                document.getElementById('initialMessageTime').textContent = this.getCurrentTime();
            }

            toggleChatbot() {
                this.isOpen = !this.isOpen;
                document.getElementById('chatbotWindow').classList.toggle('active', this.isOpen);
                
                if (this.isOpen) {
                    document.getElementById('chatbotInput').focus();
                }
            }

            sendMessage() {
                const input = document.getElementById('chatbotInput');
                const message = input.value.trim();
                
                if (!message) return;

                this.addMessage(message, 'user');
                input.value = '';
                
                this.showTypingIndicator();
                
                setTimeout(() => {
                    this.hideTypingIndicator();
                    const response = this.generateResponse(message);
                    this.addMessage(response, 'bot');
                }, 1000 + Math.random() * 1000);
            }

            addMessage(text, sender) {
                const messagesContainer = document.getElementById('chatbotMessages');
                const messageElement = document.createElement('div');
                messageElement.className = `message ${sender}`;
                
                messageElement.innerHTML = `
                    ${text}
                    <div class="message-time">${this.getCurrentTime()}</div>
                `;
                
                messagesContainer.appendChild(messageElement);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
                
                this.conversationHistory.push({
                    sender,
                    text,
                    timestamp: new Date().toISOString()
                });
            }

            showTypingIndicator() {
                const messagesContainer = document.getElementById('chatbotMessages');
                const typingElement = document.createElement('div');
                typingElement.className = 'typing-indicator';
                typingElement.id = 'typingIndicator';
                
                typingElement.innerHTML = `
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                `;
                
                messagesContainer.appendChild(typingElement);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }

            hideTypingIndicator() {
                const typingElement = document.getElementById('typingIndicator');
                if (typingElement) {
                    typingElement.remove();
                }
            }

            getCurrentTime() {
                const now = new Date();
                return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
            }

            generateResponse(userMessage) {
                const message = userMessage.toLowerCase();
                
                if (message.includes('xin chào') || message.includes('hello') || message.includes('hi')) {
                    return "Xin chào! Tôi là Bác sĩ AI của MediScan. Tôi có thể giúp gì cho sức khỏe của bạn hôm nay?";
                }
                
                if (message.includes('cảm ơn') || message.includes('thanks')) {
                    return "Không có gì! Tôi rất vui được hỗ trợ bạn. Nếu bạn có thêm câu hỏi nào khác, đừng ngần ngại hỏi nhé.";
                }
                
                if (message.includes('tạm biệt') || message.includes('bye')) {
                    return "Tạm biệt! Hãy chăm sóc bản thân thật tốt. Nếu bạn có bất kỳ vấn đề sức khỏe nào, đừng ngần ngại quay lại.";
                }
                
                if (message.includes('đau đầu') || message.includes('nhức đầu')) {
                    return "Đau đầu có thể do nhiều nguyên nhân như căng thẳng, mất nước, hoặc các vấn đề về thị lực. Bạn nên nghỉ ngơi, uống đủ nước và tránh ánh sáng mạnh. Nếu cơn đau kéo dài hoặc nghiêm trọng, hãy tham khảo ý kiến bác sĩ.";
                }
                
                if (message.includes('sốt') || message.includes('nóng')) {
                    return "Sốt thường là dấu hiệu của nhiễm trùng. Bạn nên nghỉ ngơi, uống nhiều nước và có thể dùng thuốc hạ sốt nếu cần. Nếu sốt cao trên 39°C hoặc kéo dài hơn 3 ngày, hãy đi khám bác sĩ.";
                }
                
                if (message.includes('ho') || message.includes('cough')) {
                    return "Ho có thể do cảm lạnh, dị ứng hoặc các vấn đề hô hấp. Uống nhiều nước ấm, sử dụng máy tạo độ ẩm và tránh khói thuốc có thể giúp giảm ho. Nếu ho kéo dài hơn 2 tuần hoặc kèm theo khó thở, hãy đi khám bác sĩ.";
                }
                
                return "Cảm ơn bạn đã chia sẻ thông tin. Dựa trên mô tả của bạn, tôi khuyên bạn nên nghỉ ngơi, uống đủ nước và theo dõi các triệu chứng. Nếu tình trạng không cải thiện trong 2-3 ngày hoặc trở nên nghiêm trọng hơn, hãy tham khảo ý kiến bác sĩ để được chẩn đoán chính xác. Bạn có thể mô tả chi tiết hơn về triệu chứng của mình không?";
            }
        }

        class HealthAISystem {
            constructor() {
                this.symptomPatterns = this.initializePatterns();
                this.medicalRecords = JSON.parse(localStorage.getItem('medicalRecords')) || [];
                this.medicationReminders = JSON.parse(localStorage.getItem('medicationReminders')) || [];
                this.symptomHistory = JSON.parse(localStorage.getItem('symptomHistory')) || [];
                this.exerciseHistory = JSON.parse(localStorage.getItem('exerciseHistory')) || [];
                this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
                this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
                this.map = null;
                this.markers = [];
                this.professionalAI = new ProfessionalHealthAI();
                this.chatbot = new ChatbotDoctor();
                this.initializeEventListeners();
                this.checkAuthState();
                this.loadMedicalRecords();
                this.loadMedicationReminders();
                this.loadSymptomHistory();
                this.loadExerciseHistory();
                this.initializeMap();
                this.updateSymptomChart();
                this.setupExerciseTracking();
            }

            initializePatterns() {
                return {
                    respiratory: ['cough', 'fever', 'fatigue', 'breathing', 'chest'],
                    neurological: ['headache', 'dizziness', 'vision', 'numbness', 'confusion'],
                    gastrointestinal: ['nausea', 'vomiting', 'abdominal', 'diarrhea', 'appetite'],
                    musculoskeletal: ['pain', 'swelling', 'stiffness', 'weakness', 'movement']
                };
            }

            initializeEventListeners() {
                document.getElementById('symptomForm').addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.analyzeSymptoms();
                });

                document.getElementById('loginBtn').addEventListener('click', () => this.showAuthModal('login'));
                document.getElementById('registerBtn').addEventListener('click', () => this.showAuthModal('register'));
                document.getElementById('closeModal').addEventListener('click', () => this.hideAuthModal());
                document.getElementById('authSwitch').addEventListener('click', (e) => {
                    e.preventDefault();
                    this.toggleAuthMode();
                });
                document.getElementById('authForm').addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleAuth();
                });

                document.querySelectorAll('.tab').forEach(tab => {
                    tab.addEventListener('click', (e) => {
                        this.switchTab(e.target.dataset.tab);
                    });
                });

                document.getElementById('saveRecordBtn').addEventListener('click', () => this.saveMedicalRecord());
                document.getElementById('addRecordBtn').addEventListener('click', () => this.addNewRecord());
                document.getElementById('calculateBmiBtn').addEventListener('click', () => this.calculateBMI());
                document.getElementById('generatePlanBtn').addEventListener('click', () => this.generateTreatmentPlan());
                document.getElementById('updatePredictionBtn').addEventListener('click', () => this.updateHealthPrediction());
                document.getElementById('generateNutritionBtn').addEventListener('click', () => this.generateNutritionPlan());
                document.getElementById('updateHealthScoreBtn').addEventListener('click', () => this.updateHealthScore());
                
                document.getElementById('findHospitalsBtn').addEventListener('click', () => this.findNearbyHospitals());
                document.getElementById('useCurrentLocation').addEventListener('click', () => this.useCurrentLocation());
                document.getElementById('addReminderBtn').addEventListener('click', () => this.addMedicationReminder());
                document.getElementById('logSymptomBtn').addEventListener('click', () => this.logSymptom());
                document.getElementById('logExerciseBtn').addEventListener('click', () => this.logExercise());
                document.getElementById('symptomSeverity').addEventListener('input', (e) => {
                    document.getElementById('severityValue').textContent = e.target.value;
                });
            }

            setupExerciseTracking() {
                document.querySelectorAll('#exercisePlan .btn-outline').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const exercise = e.target.dataset.exercise;
                        this.markExerciseCompleted(exercise);
                    });
                });
            }

            markExerciseCompleted(exerciseType) {
                const exerciseItem = document.querySelector(`[data-exercise="${exerciseType}"]`).closest('.exercise-item');
                exerciseItem.classList.add('exercise-completed');
                
const exercise = {
id: Date.now(),
type: exerciseType,
duration: 30,
intensity: 'moderate',
date: new Date().toLocaleDateString(),
timestamp: new Date().toISOString()
};

this.exerciseHistory.push(exercise);
localStorage.setItem('exerciseHistory', JSON.stringify(this.exerciseHistory));
this.loadExerciseHistory();

alert(`Đã đánh dấu hoàn thành bài tập ${this.getExerciseTypeText(exerciseType)}`);
}

initializeMap() {
this.map = L.map('hospitalMap').setView([10.762622, 106.660172], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '© OpenStreetMap contributors'
}).addTo(this.map);
}

checkAuthState() {
if (this.isLoggedIn && this.currentUser) {
document.getElementById('loginBtn').style.display = 'none';
document.getElementById('registerBtn').textContent = 'Đăng Xuất';
document.getElementById('registerBtn').onclick = () => this.logout();
} else {
document.getElementById('loginBtn').style.display = 'inline-block';
document.getElementById('registerBtn').textContent = 'Đăng Ký';
document.getElementById('registerBtn').onclick = () => this.showAuthModal('register');
}
}

showAuthModal(mode) {
const modal = document.getElementById('authModal');
const title = document.getElementById('authTitle');
const submitBtn = document.getElementById('authSubmit');
const confirmGroup = document.getElementById('confirmPasswordGroup');
const switchLink = document.getElementById('authSwitch');

if (mode === 'login') {
title.textContent = 'Đăng Nhập';
submitBtn.textContent = 'Đăng Nhập';
confirmGroup.style.display = 'none';
switchLink.textContent = "Chưa có tài khoản? Đăng ký";
} else {
title.textContent = 'Đăng Ký';
submitBtn.textContent = 'Đăng Ký';
confirmGroup.style.display = 'block';
switchLink.textContent = "Đã có tài khoản? Đăng nhập";
}

modal.classList.add('active');
document.getElementById('authForm').dataset.mode = mode;
}

hideAuthModal() {
document.getElementById('authModal').classList.remove('active');
document.getElementById('authForm').reset();
}

toggleAuthMode() {
const currentMode = document.getElementById('authForm').dataset.mode;
const newMode = currentMode === 'login' ? 'register' : 'login';
this.showAuthModal(newMode);
}

handleAuth() {
const mode = document.getElementById('authForm').dataset.mode;
const email = document.getElementById('authEmail').value;
const password = document.getElementById('authPassword').value;
const confirmPassword = document.getElementById('authConfirmPassword').value;

if (mode === 'register') {
if (password !== confirmPassword) {
alert('Mật khẩu không khớp');
return;
}
if (password.length < 6) {
alert('Mật khẩu phải có ít nhất 6 ký tự');
return;
}

const users = JSON.parse(localStorage.getItem('users')) || [];
if (users.find(user => user.email === email)) {
alert('Đã tồn tại người dùng với email này');
return;
}

users.push({ email, password });
localStorage.setItem('users', JSON.stringify(users));

this.currentUser = { email };
this.isLoggedIn = true;
localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
localStorage.setItem('isLoggedIn', 'true');

alert('Đăng ký thành công!');
this.hideAuthModal();
this.checkAuthState();
} else {
const users = JSON.parse(localStorage.getItem('users')) || [];
const user = users.find(user => user.email === email && user.password === password);

if (user) {
this.currentUser = { email: user.email };
this.isLoggedIn = true;
localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
localStorage.setItem('isLoggedIn', 'true');

alert('Đăng nhập thành công!');
this.hideAuthModal();
this.checkAuthState();
} else {
alert('Email hoặc mật khẩu không hợp lệ');
}
}
}

logout() {
this.isLoggedIn = false;
this.currentUser = null;
localStorage.removeItem('currentUser');
localStorage.setItem('isLoggedIn', 'false');
this.checkAuthState();
alert('Đã đăng xuất thành công');
}

switchTab(tabName) {
document.querySelectorAll('.tab').forEach(tab => {
tab.classList.remove('active');
});
document.querySelectorAll('.tab-content').forEach(content => {
content.classList.remove('active');
});

document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
document.getElementById(`${tabName}-content`).classList.add('active');
}

async analyzeSymptoms() {
if (!this.isLoggedIn) {
alert('Vui lòng đăng nhập để sử dụng tính năng này');
this.showAuthModal('login');
return;
}

const loadingIndicator = document.getElementById('loadingIndicator');
const resultContainer = document.getElementById('resultContainer');

loadingIndicator.style.display = 'block';
resultContainer.style.display = 'none';

try {
const analysis = await this.performAnalysis();
this.displayResults(analysis);
loadingIndicator.style.display = 'none';
resultContainer.style.display = 'block';
resultContainer.scrollIntoView({ behavior: 'smooth' });
} catch (error) {
loadingIndicator.style.display = 'none';
this.handleError(error);
}
}

async performAnalysis() {
await new Promise(resolve => setTimeout(resolve, 2000));

const symptoms = document.getElementById('symptoms').value.toLowerCase();
const age = parseInt(document.getElementById('age').value);
const duration = document.getElementById('duration').value;

const selectedSymptoms = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
.map(checkbox => checkbox.value);

return this.generateAssessment(symptoms, age, duration, selectedSymptoms);
}

generateAssessment(symptoms, age, duration, selectedSymptoms) {
const symptomProfile = this.analyzeSymptomProfile(symptoms, selectedSymptoms);
const conditions = this.matchConditions(symptomProfile, age, duration);

return {
primaryCondition: conditions[0],
alternativeConditions: conditions.slice(1),
recommendations: this.generateRecommendations(symptomProfile, age),
urgency: this.assessUrgency(symptomProfile)
};
}

analyzeSymptomProfile(symptoms, selectedSymptoms) {
const allSymptoms = symptoms + ' ' + selectedSymptoms.join(' ');
const profile = {
hasFever: allSymptoms.includes('fever'),
hasRespiratory: this.symptomPatterns.respiratory.some(s => allSymptoms.includes(s)),
hasNeurological: this.symptomPatterns.neurological.some(s => allSymptoms.includes(s)),
hasGastrointestinal: this.symptomPatterns.gastrointestinal.some(s => allSymptoms.includes(s)),
symptomCount: selectedSymptoms.length + (symptoms ? 1 : 0)
};
return profile;
}

matchConditions(profile, age, duration) {
const conditions = [];

if (profile.hasFever && profile.hasRespiratory) {
conditions.push({
name: "Nhiễm trùng đường hô hấp trên",
confidence: 85,
description: "Nhiễm virus ảnh hưởng đến mũi, cổ họng và đường thở",
symptoms: ["Sốt", "Ho", "Mệt mỏi", "Đau nhức cơ thể"]
});
}

if (profile.hasNeurological && !profile.hasFever) {
conditions.push({
name: "Đau đầu căng thẳng",
confidence: 78,
description: "Đau đầu do co thắt cơ thường liên quan đến căng thẳng",
symptoms: ["Đau đầu", "Cứng cổ", "Cảm giác áp lực"]
});
}

if (profile.hasGastrointestinal && profile.symptomCount >= 2) {
conditions.push({
name: "Viêm dạ dày ruột",
confidence: 72,
description: "Viêm dạ dày và ruột",
symptoms: ["Buồn nôn", "Khó chịu ở bụng", "Mệt mỏi"]
});
}

if (conditions.length === 0) {
conditions.push({
name: "Hội chứng virus thông thường",
confidence: 65,
description: "Nhiễm virus thông thường với các triệu chứng đa dạng",
symptoms: ["Mệt mỏi", "Khó chịu", "Khó chịu nhẹ"]
});
}

return conditions.sort((a, b) => b.confidence - a.confidence);
}

generateRecommendations(profile, age) {
const recommendations = [];

recommendations.push("Nghỉ ngơi và duy trì đủ nước");
recommendations.push("Theo dõi triệu chứng để phát hiện thay đổi");

if (profile.hasFever) {
recommendations.push("Kiểm tra nhiệt độ thường xuyên");
recommendations.push("Cân nhắc sử dụng thuốc hạ sốt không kê đơn nếu cần");
}

if (profile.hasRespiratory) {
recommendations.push("Sử dụng máy tạo độ ẩm để thoải mái hơn");
recommendations.push("Tránh các chất kích thích như khói thuốc");
}

if (age > 65 || profile.symptomCount > 3) {
recommendations.push("Tham khảo ý kiến nhà cung cấp dịch vụ y tế trong vòng 24-48 giờ");
}

return recommendations;
}

assessUrgency(profile) {
if (profile.hasNeurological && profile.symptomCount > 2) return "moderate";
if (profile.hasFever && profile.symptomCount > 3) return "moderate";
return "low";
}

displayResults(analysis) {
const resultContent = document.getElementById('resultContent');
const confidenceLevel = document.getElementById('confidenceLevel');

confidenceLevel.textContent = `${analysis.primaryCondition.confidence}% Độ tin cậy`;

let html = `
<div class="condition-primary">
<h4>${analysis.primaryCondition.name}</h4>
<p>${analysis.primaryCondition.description}</p>
<div class="symptoms-list">
<strong>Triệu chứng chính:</strong> ${analysis.primaryCondition.symptoms.join(', ')}
</div>
</div>
`;

if (analysis.alternativeConditions.length > 0) {
html += `<div class="alternative-conditions">
<h5>Cân nhắc thay thế:</h5>
<ul>`;

analysis.alternativeConditions.forEach(condition => {
html += `<li><strong>${condition.name}</strong> (${condition.confidence}%): ${condition.description}</li>`;
});

html += `</ul></div>`;
}

html += `<div class="recommendations">
<h5>Hành động được khuyến nghị:</h5>
<ul>`;

analysis.recommendations.forEach(rec => {
html += `<li>${rec}</li>`;
});

html += `</ul></div>`;

if (analysis.urgency === "moderate") {
html += `<div class="urgency-notice">
<p><i class="fas fa-exclamation-triangle"></i> <strong>Mức độ khẩn cấp trung bình:</strong> Cân nhắc tìm kiếm tư vấn y tế nếu triệu chứng kéo dài hoặc trở nên tồi tệ hơn.</p>
</div>`;
}

resultContent.innerHTML = html;
}

saveMedicalRecord() {
if (!this.isLoggedIn) {
alert('Vui lòng đăng nhập để lưu hồ sơ y tế');
this.showAuthModal('login');
return;
}

const patientName = document.getElementById('patientName').value;
const medicalHistory = document.getElementById('medicalHistory').value;
const medications = document.getElementById('medications').value;

if (!patientName) {
alert('Vui lòng nhập tên bệnh nhân');
return;
}

const record = {
id: Date.now(),
patientName,
medicalHistory,
medications,
date: new Date().toLocaleDateString(),
timestamp: new Date().toISOString()
};

this.medicalRecords.push(record);
localStorage.setItem('medicalRecords', JSON.stringify(this.medicalRecords));

this.loadMedicalRecords();
this.clearRecordForm();

alert('Hồ sơ y tế đã được lưu thành công');
}

addNewRecord() {
this.clearRecordForm();
}

clearRecordForm() {
document.getElementById('patientName').value = '';
document.getElementById('medicalHistory').value = '';
document.getElementById('medications').value = '';
}

loadMedicalRecords() {
const container = document.getElementById('recordsContainer');

if (this.medicalRecords.length === 0) {
container.innerHTML = '<p>Chưa có hồ sơ y tế nào được lưu.</p>';
return;
}

const recordsHtml = this.medicalRecords.map(record => `
<div class="patient-record" style="margin-bottom: 1rem; padding: 1rem; border: 1px solid #eee;">
<h5>${record.patientName} - ${record.date}</h5>
<p><strong>Lịch sử y tế:</strong> ${record.medicalHistory || 'Không xác định'}</p>
<p><strong>Thuốc:</strong> ${record.medications || 'Không xác định'}</p>
<button class="btn" onclick="healthAI.deleteRecord(${record.id})" style="margin-top: 0.5rem;">Xóa</button>
</div>
`).join('');

container.innerHTML = recordsHtml;
}

deleteRecord(id) {
this.medicalRecords = this.medicalRecords.filter(record => record.id !== id);
localStorage.setItem('medicalRecords', JSON.stringify(this.medicalRecords));
this.loadMedicalRecords();
}

calculateBMI() {
const height = parseFloat(document.getElementById('height').value);
const weight = parseFloat(document.getElementById('weight').value);

if (!height || !weight) {
alert('Vui lòng nhập cả chiều cao và cân nặng');
return;
}

const heightInMeters = height / 100;
const bmi = weight / (heightInMeters * heightInMeters);
const roundedBMI = bmi.toFixed(1);

let category = '';
let bmiClass = '';

if (bmi < 18.5) {
category = 'Thiếu cân';
bmiClass = 'bmi-normal';
} else if (bmi < 25) {
category = 'Cân nặng bình thường';
bmiClass = 'bmi-normal';
} else if (bmi < 30) {
category = 'Thừa cân';
bmiClass = 'bmi-overweight';
} else {
category = 'Béo phì';
bmiClass = 'bmi-obese';
}

const resultDiv = document.getElementById('bmiResult');
resultDiv.className = `bmi-result ${bmiClass}`;
resultDiv.innerHTML = `
<h4>Chỉ số BMI của bạn: ${roundedBMI}</h4>
<p>Phân loại: ${category}</p>
<p>${this.getBMIAdvice(category)}</p>
`;
}

getBMIAdvice(category) {
const advice = {
'Thiếu cân': 'Cân nhắc tham khảo ý kiến chuyên gia dinh dưỡng để phát triển kế hoạch tăng cân lành mạnh.',
'Cân nặng bình thường': 'Duy trì lối sống lành mạnh hiện tại với chế độ ăn uống cân bằng và tập thể dục thường xuyên.',
'Thừa cân': 'Tập trung vào dinh dưỡng cân bằng và tăng cường hoạt động thể chất. Cân nhắc tham khảo ý kiến nhà cung cấp dịch vụ y tế.',
'Béo phì': 'Khuyến nghị tham khảo ý kiến nhà cung cấp dịch vụ y tế để có kế hoạch quản lý cân nặng toàn diện.'
};
return advice[category] || 'Duy trì lối sống lành mạnh.';
}

generateTreatmentPlan() {
if (!this.isLoggedIn) {
alert('Vui lòng đăng nhập để tạo kế hoạch điều trị');
this.showAuthModal('login');
return;
}

const symptoms = document.getElementById('symptoms').value;
if (!symptoms) {
alert('Vui lòng nhập triệu chứng trong phần chẩn đoán trước');
document.querySelector('[data-tab="diagnosis"]').click();
return;
}

const planContent = document.getElementById('treatmentPlanContent');
planContent.innerHTML = `
<div class="plan-item">
<h4>Giai đoạn đầu (Ngày 1-3)</h4>
<p>Quản lý nghỉ ngơi và hydrat hóa. Theo dõi triệu chứng chặt chẽ.</p>
<ul>
<li>Nghỉ ngơi tại giường khi cần</li>
<li>Tăng lượng chất lỏng lên 2-3 lít mỗi ngày</li>
<li>Theo dõi nhiệt độ mỗi 6 giờ</li>
</ul>
</div>
<div class="plan-item">
<h4>Giai đoạn dùng thuốc (Ngày 4-7)</h4>
<p>Quản lý thuốc cụ thể theo triệu chứng</p>
<ul>
<li>Acetaminophen 500mg mỗi 6 giờ khi cần cho sốt</li>
<li>Thuốc kháng histamine cho triệu chứng dị ứng nếu có</li>
<li>Viên ngậm họng để giảm ho</li>
</ul>
</div>
<div class="plan-item">
<h4>Giai đoạn phục hồi (Tuần 2+)</h4>
<p>Quay trở lại hoạt động bình thường dần dần</p>
<ul>
<li>Tập thể dục nhẹ sau 7 ngày không có triệu chứng</li>
<li>Tư vấn theo dõi nếu triệu chứng kéo dài</li>
<li>Hỗ trợ dinh dưỡng với bổ sung vitamin</li>
</ul>
</div>
`;
}

logExercise() {
if (!this.isLoggedIn) {
alert('Vui lòng đăng nhập để ghi nhận bài tập');
this.showAuthModal('login');
return;
}

const type = document.getElementById('exerciseType').value;
const duration = document.getElementById('exerciseDuration').value;
const intensity = document.getElementById('exerciseIntensity').value;

if (!duration) {
alert('Vui lòng nhập thời gian tập luyện');
return;
}

const exercise = {
id: Date.now(),
type,
duration: parseInt(duration),
intensity,
date: new Date().toLocaleDateString(),
timestamp: new Date().toISOString()
};

this.exerciseHistory.push(exercise);
localStorage.setItem('exerciseHistory', JSON.stringify(this.exerciseHistory));

this.loadExerciseHistory();
this.clearExerciseForm();

alert('Đã ghi nhận bài tập');
}

loadExerciseHistory() {
const container = document.getElementById('exerciseHistory');

if (this.exerciseHistory.length === 0) {
container.innerHTML = '<p>Chưa có bài tập nào được ghi nhận.</p>';
return;
}

const recentExercises = this.exerciseHistory.slice(-5).reverse();
const exercisesHtml = recentExercises.map(exercise => `
<div class="exercise-item">
<div>
<h5>${this.getExerciseTypeText(exercise.type)}</h5>
<p>Thời gian: ${exercise.duration} phút</p>
<p>Cường độ: ${this.getIntensityText(exercise.intensity)}</p>
</div>
<div>
${exercise.date}
</div>
</div>
`).join('');

container.innerHTML = exercisesHtml;
}

getExerciseTypeText(type) {
const types = {
'walking': 'Đi bộ',
'running': 'Chạy bộ',
'cycling': 'Đạp xe',
'swimming': 'Bơi lội',
'yoga': 'Yoga',
'strength': 'Tập tạ'
};
return types[type] || type;
}

getIntensityText(intensity) {
const intensities = {
'low': 'Nhẹ',
'moderate': 'Trung bình',
'high': 'Cao'
};
return intensities[intensity] || intensity;
}

clearExerciseForm() {
document.getElementById('exerciseDuration').value = '';
document.getElementById('exerciseIntensity').value = 'moderate';
}

generateNutritionPlan() {
if (!this.isLoggedIn) {
alert('Vui lòng đăng nhập để tạo kế hoạch dinh dưỡng');
this.showAuthModal('login');
return;
}

const symptoms = document.getElementById('symptoms').value.toLowerCase();
const age = parseInt(document.getElementById('age').value) || 30;

let nutritionHtml = '';

if (symptoms.includes('headache') || symptoms.includes('stress')) {
nutritionHtml += `
<div class="food-item">
<div class="food-icon">
<i class="fas fa-seedling"></i>
</div>
<div class="food-details">
<h5>Hạnh nhân và quả óc chó</h5>
<p>Nguồn magiê và omega-3 tự nhiên</p>
<div class="food-benefits">
<span class="food-benefit">Giảm căng thẳng</span>
<span class="food-benefit">Cải thiện tâm trạng</span>
<span class="food-benefit">Tốt cho não bộ</span>
</div>
</div>
</div>
`;
}

if (symptoms.includes('cough') || symptoms.includes('breathing')) {
nutritionHtml += `
<div class="food-item">
<div class="food-icon">
<i class="fas fa-lemon"></i>
</div>
<div class="food-details">
<h5>Cam, chanh và tỏi</h5>
<p>Thực phẩm giàu vitamin C và allicin</p>
<div class="food-benefits">
<span class="food-benefit">Tăng cường miễn dịch</span>
<span class="food-benefit">Kháng khuẩn</span>
<span class="food-benefit">Giảm viêm</span>
</div>
</div>
</div>
`;
}

if (symptoms.includes('fatigue') || symptoms.includes('tired')) {
nutritionHtml += `
<div class="food-item">
<div class="food-icon">
<i class="fas fa-leaf"></i>
</div>
<div class="food-details">
<h5>Rau bina và các loại đậu</h5>
<p>Nguồn sắt và protein thực vật</p>
<div class="food-benefits">
<span class="food-benefit">Tăng năng lượng</span>
<span class="food-benefit">Bổ máu</span>
<span class="food-benefit">Cung cấp dinh dưỡng</span>
</div>
</div>
</div>
`;
}

if (age > 50) {
nutritionHtml += `
<div class="food-item">
<div class="food-icon">
<i class="fas fa-bone"></i>
</div>
<div class="food-details">
<h5>Sữa và sản phẩm từ sữa</h5>
<p>Nguồn canxi và vitamin D</p>
<div class="food-benefits">
<span class="food-benefit">Tốt cho xương</span>
<span class="food-benefit">Ngừa loãng xương</span>
<span class="food-benefit">Cân bằng dinh dưỡng</span>
</div>
</div>
</div>
`;
}

document.getElementById('nutritionContent').innerHTML = nutritionHtml;
alert('Kế hoạch dinh dưỡng đã được cập nhật dựa trên thông tin của bạn');
}

updateHealthScore() {
const scoreCircle = document.querySelector('.score-circle');
const scoreValue = document.querySelector('.score-value');
const newScore = Math.floor(Math.random() * 30) + 70;

scoreValue.textContent = newScore;
scoreCircle.style.background = `conic-gradient(var(--secondary) 0% ${newScore}%, var(--gray-light) ${newScore}% 100%)`;

alert(`Điểm sức khỏe đã được cập nhật: ${newScore}`);
}

updateHealthPrediction() {
const chart = document.getElementById('predictionChart');
const bars = chart.querySelectorAll('.chart-bar');

bars.forEach(bar => {
const newHeight = Math.floor(Math.random() * 80) + 10;
bar.style.height = `${newHeight}%`;
});

alert('Dự đoán sức khỏe đã được cập nhật dựa trên dữ liệu mới nhất');
}

findNearbyHospitals() {
const locationInput = document.getElementById('locationInput').value;

if (!locationInput && !navigator.geolocation) {
alert('Vui lòng nhập địa chỉ hoặc cho phép truy cập vị trí');
return;
}

const hospitals = this.getMockHospitalsData();
this.displayHospitals(hospitals);
this.updateMapWithHospitals(hospitals);
}

useCurrentLocation() {
if (!navigator.geolocation) {
alert('Trình duyệt của bạn không hỗ trợ định vị');
return;
}

navigator.geolocation.getCurrentPosition(
(position) => {
const lat = position.coords.latitude;
const lng = position.coords.longitude;

this.map.setView([lat, lng], 13);
L.marker([lat, lng]).addTo(this.map)
.bindPopup('Vị trí của bạn')
.openPopup();

document.getElementById('locationInput').value = 'Vị trí hiện tại';

const hospitals = this.getMockHospitalsData();
this.displayHospitals(hospitals);
this.updateMapWithHospitals(hospitals);
},
(error) => {
alert('Không thể lấy vị trí hiện tại: ' + error.message);
}
);
}

getMockHospitalsData() {
return [
{
name: "Bệnh viện Chợ Rẫy",
address: "201B Nguyễn Chí Thanh, Phường 12, Quận 5, TP.HCM",
phone: "028 3855 4137",
distance: "1.2 km",
lat: 10.7629,
lng: 106.6602,
type: "Đa khoa",
emergency: true
},
{
name: "Bệnh viện Đại học Y Dược",
address: "215 Hồng Bàng, Phường 11, Quận 5, TP.HCM",
phone: "028 3855 8411",
distance: "1.5 km",
lat: 10.7542,
lng: 106.6624,
type: "Đa khoa",
emergency: true
},
{
name: "Bệnh viện Nhân dân 115",
address: "527 Sư Vạn Hạnh, Phường 12, Quận 10, TP.HCM",
phone: "028 3865 4249",
distance: "2.3 km",
lat: 10.7721,
lng: 106.6691,
type: "Đa khoa",
emergency: true
},
{
name: "Bệnh viện Nhi Đồng 1",
address: "341 Sư Vạn Hạnh, Phường 10, Quận 10, TP.HCM",
phone: "028 3927 1119",
distance: "2.8 km",
lat: 10.7756,
lng: 106.6679,
type: "Nhi khoa",
emergency: true
},
{
name: "Bệnh viện Từ Dũ",
address: "284 Cống Quỳnh, Phường Phạm Ngũ Lão, Quận 1, TP.HCM",
phone: "028 5404 2829",
distance: "3.1 km",
lat: 10.7674,
lng: 106.6893,
type: "Phụ sản",
emergency: true
}
];
}

displayHospitals(hospitals) {
const container = document.getElementById('hospitalsList');

const hospitalsHtml = hospitals.map(hospital => `
<div class="hospital-item" data-lat="${hospital.lat}" data-lng="${hospital.lng}">
<h4>${hospital.name}</h4>
<p><i class="fas fa-map-marker-alt"></i> ${hospital.address}</p>
<p><i class="fas fa-phone"></i> ${hospital.phone}</p>
<p><i class="fas fa-stethoscope"></i> ${hospital.type}</p>
<p class="hospital-distance"><i class="fas fa-walking"></i> ${hospital.distance}</p>
${hospital.emergency ? '<span style="color: var(--danger);"><i class="fas fa-plus-circle"></i> Có cấp cứu</span>' : ''}
</div>
`).join('');

container.innerHTML = hospitalsHtml;

document.querySelectorAll('.hospital-item').forEach(item => {
item.addEventListener('click', () => {
const lat = parseFloat(item.dataset.lat);
const lng = parseFloat(item.dataset.lng);
this.map.setView([lat, lng], 16);

document.querySelectorAll('.hospital-item').forEach(i => i.classList.remove('active'));
item.classList.add('active');
});
});
}

updateMapWithHospitals(hospitals) {
this.markers.forEach(marker => this.map.removeLayer(marker));
this.markers = [];

hospitals.forEach(hospital => {
const marker = L.marker([hospital.lat, hospital.lng]).addTo(this.map);
marker.bindPopup(`
<strong>${hospital.name}</strong><br>
${hospital.address}<br>
📞 ${hospital.phone}<br>
🏥 ${hospital.type}<br>
${hospital.emergency ? '🆘 Có cấp cứu' : ''}
`);
this.markers.push(marker);
});
}

addMedicationReminder() {
if (!this.isLoggedIn) {
alert('Vui lòng đăng nhập để đặt nhắc nhở');
this.showAuthModal('login');
return;
}

const name = document.getElementById('medicationName').value;
const dosage = document.getElementById('medicationDosage').value;
const time = document.getElementById('reminderTime').value;
const frequency = document.getElementById('reminderFrequency').value;

if (!name || !dosage || !time) {
alert('Vui lòng điền đầy đủ thông tin');
return;
}

const reminder = {
id: Date.now(),
name,
dosage,
time,
frequency,
active: true
};

this.medicationReminders.push(reminder);
localStorage.setItem('medicationReminders', JSON.stringify(this.medicationReminders));

this.loadMedicationReminders();
this.clearReminderForm();

alert('Đã thêm nhắc nhở uống thuốc');
}

loadMedicationReminders() {
const container = document.getElementById('remindersList');

if (this.medicationReminders.length === 0) {
container.innerHTML = '<p>Chưa có nhắc nhở nào được đặt.</p>';
return;
}

const remindersHtml = this.medicationReminders.map(reminder => `
<div class="reminder-item">
<div>
<h5>${reminder.name}</h5>
<p>Liều lượng: ${reminder.dosage}</p>
<p>Tần suất: ${this.getFrequencyText(reminder.frequency)}</p>
</div>
<div class="reminder-time">
${reminder.time}
</div>
</div>
`).join('');

container.innerHTML = remindersHtml;
}

getFrequencyText(frequency) {
const frequencies = {
'daily': 'Hàng ngày',
'weekly': 'Hàng tuần',
'monthly': 'Hàng tháng'
};
return frequencies[frequency] || frequency;
}

clearReminderForm() {
document.getElementById('medicationName').value = '';
document.getElementById('medicationDosage').value = '';
document.getElementById('reminderTime').value = '';
document.getElementById('reminderFrequency').value = 'daily';
}

logSymptom() {
if (!this.isLoggedIn) {
alert('Vui lòng đăng nhập để ghi nhận triệu chứng');
this.showAuthModal('login');
return;
}

const type = document.getElementById('symptomType').value;
const severity = document.getElementById('symptomSeverity').value;
const notes = document.getElementById('symptomNotes').value;

const symptom = {
id: Date.now(),
type,
severity: parseInt(severity),
notes,
date: new Date().toLocaleDateString(),
timestamp: new Date().toISOString()
};

this.symptomHistory.push(symptom);
localStorage.setItem('symptomHistory', JSON.stringify(this.symptomHistory));

this.loadSymptomHistory();
this.updateSymptomChart();
this.clearSymptomForm();

alert('Đã ghi nhận triệu chứng');
}

loadSymptomHistory() {
const container = document.getElementById('symptomHistory');

if (this.symptomHistory.length === 0) {
container.innerHTML = '<p>Chưa có triệu chứng nào được ghi nhận.</p>';
return;
}

const recentSymptoms = this.symptomHistory.slice(-5).reverse();
const symptomsHtml = recentSymptoms.map(symptom => `
<div class="reminder-item">
<div>
<h5>${this.getSymptomTypeText(symptom.type)}</h5>
<p>Mức độ: ${symptom.severity}/10</p>
<p>${symptom.notes || 'Không có ghi chú'}</p>
</div>
<div>
${symptom.date}
</div>
</div>
`).join('');

container.innerHTML = symptomsHtml;
}

getSymptomTypeText(type) {
const types = {
'pain': 'Đau',
'fever': 'Sốt',
'fatigue': 'Mệt mỏi',
'nausea': 'Buồn nôn',
'headache': 'Đau đầu'
};
return types[type] || type;
}

updateSymptomChart() {
const chart = document.getElementById('symptomChart');
const recentSymptoms = this.symptomHistory.slice(-7);

let chartHtml = '';
recentSymptoms.forEach(symptom => {
const height = (symptom.severity / 10) * 100;
chartHtml += `<div class="chart-bar-tracker" style="height: ${height}%"></div>`;
});

chart.innerHTML = chartHtml;
}

clearSymptomForm() {
document.getElementById('symptomSeverity').value = 5;
document.getElementById('severityValue').textContent = '5';
document.getElementById('symptomNotes').value = '';
}

handleError(error) {
alert('Lỗi phân tích triệu chứng. Vui lòng thử lại.');
console.error('Lỗi phân tích:', error);
}
}

let healthAI;
document.addEventListener('DOMContentLoaded', () => {
healthAI = new HealthAISystem();
});