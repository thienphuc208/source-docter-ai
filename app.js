class MedicalAIAnalyzer {
    constructor() {
        this.symptomPatterns = this.initializePatterns();
        this.initializeEventListeners();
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
    }

    async analyzeSymptoms() {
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
                name: "Upper Respiratory Infection",
                confidence: 85,
                description: "Viral infection affecting nose, throat, and airways",
                symptoms: ["Fever", "Cough", "Fatigue", "Body aches"]
            });
        }

        if (profile.hasNeurological && !profile.hasFever) {
            conditions.push({
                name: "Tension Headache",
                confidence: 78,
                description: "Muscle contraction headache often stress-related",
                symptoms: ["Headache", "Neck stiffness", "Pressure sensation"]
            });
        }

        if (profile.hasGastrointestinal && profile.symptomCount >= 2) {
            conditions.push({
                name: "Gastroenteritis",
                confidence: 72,
                description: "Inflammation of stomach and intestines",
                symptoms: ["Nausea", "Abdominal discomfort", "Fatigue"]
            });
        }

        if (conditions.length === 0) {
            conditions.push({
                name: "General Viral Syndrome",
                confidence: 65,
                description: "Common viral infection with varied symptoms",
                symptoms: ["Fatigue", "Malaise", "Mild discomfort"]
            });
        }

        return conditions.sort((a, b) => b.confidence - a.confidence);
    }

    generateRecommendations(profile, age) {
        const recommendations = [];

        recommendations.push("Rest and maintain adequate hydration");
        recommendations.push("Monitor symptoms for changes");

        if (profile.hasFever) {
            recommendations.push("Check temperature regularly");
            recommendations.push("Consider over-the-counter fever reducers if needed");
        }

        if (profile.hasRespiratory) {
            recommendations.push("Use humidifier for comfort");
            recommendations.push("Avoid irritants like smoke");
        }

        if (age > 65 || profile.symptomCount > 3) {
            recommendations.push("Consult healthcare provider within 24-48 hours");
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

        confidenceLevel.textContent = `${analysis.primaryCondition.confidence}% Confidence`;

        let html = `
                    <div class="condition-primary">
                        <h4>${analysis.primaryCondition.name}</h4>
                        <p>${analysis.primaryCondition.description}</p>
                        <div class="symptoms-list">
                            <strong>Key Symptoms:</strong> ${analysis.primaryCondition.symptoms.join(', ')}
                        </div>
                    </div>
                `;

        if (analysis.alternativeConditions.length > 0) {
            html += `<div class="alternative-conditions">
                        <h5>Alternative Considerations:</h5>
                        <ul>`;

            analysis.alternativeConditions.forEach(condition => {
                html += `<li><strong>${condition.name}</strong> (${condition.confidence}%): ${condition.description}</li>`;
            });

            html += `</ul></div>`;
        }

        html += `<div class="recommendations">
                    <h5>Recommended Actions:</h5>
                    <ul>`;

        analysis.recommendations.forEach(rec => {
            html += `<li>${rec}</li>`;
        });

        html += `</ul></div>`;

        if (analysis.urgency === "moderate") {
            html += `<div class="urgency-notice">
                        <p><i class="fas fa-exclamation-triangle"></i> <strong>Moderate Urgency:</strong> Consider seeking medical advice if symptoms persist or worsen.</p>
                    </div>`;
        }

        resultContent.innerHTML = html;
    }

    handleError(error) {
        alert('Error analyzing symptoms. Please try again.');
        console.error('Analysis Error:', error);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new MedicalAIAnalyzer();
});