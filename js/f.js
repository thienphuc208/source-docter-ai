 class FamilyHealthManager {
            constructor() {
                this.familyMembers = JSON.parse(localStorage.getItem('familyMembers')) || [];
                this.vaccinations = JSON.parse(localStorage.getItem('vaccinations')) || [];
                this.isEditing = false;
                this.currentMemberId = null;
                this.initializeEventListeners();
                this.loadFamilyMembers();
                this.loadVaccinations();
                this.updateDashboard();
            }

            initializeEventListeners() {

                document.getElementById('addMemberBtn').addEventListener('click', () => this.openMemberModal());
                document.getElementById('addFirstMemberBtn').addEventListener('click', () => this.openMemberModal());
                document.getElementById('closeMemberModal').addEventListener('click', () => this.closeMemberModal());
                document.getElementById('memberForm').addEventListener('submit', (e) => this.saveMember(e));
                

                document.getElementById('addVaccinationBtn').addEventListener('click', () => this.openVaccinationModal());
                document.getElementById('closeVaccinationModal').addEventListener('click', () => this.closeVaccinationModal());
                document.getElementById('vaccinationForm').addEventListener('submit', (e) => this.saveVaccination(e));

                document.getElementById('memberModal').addEventListener('click', (e) => {
                    if (e.target.id === 'memberModal') this.closeMemberModal();
                });
                
                document.getElementById('vaccinationModal').addEventListener('click', (e) => {
                    if (e.target.id === 'vaccinationModal') this.closeVaccinationModal();
                });
            }

            openMemberModal(memberId = null) {
                this.isEditing = memberId !== null;
                this.currentMemberId = memberId;
                
                const modal = document.getElementById('memberModal');
                const title = document.getElementById('memberModalTitle');
                
                if (this.isEditing) {
                    title.textContent = 'Chỉnh Sửa Thành Viên';
                    this.populateMemberForm(memberId);
                } else {
                    title.textContent = 'Thêm Thành Viên Gia Đình';
                    document.getElementById('memberForm').reset();
                    document.getElementById('memberId').value = '';
                }
                
                modal.classList.add('active');
            }

            closeMemberModal() {
                document.getElementById('memberModal').classList.remove('active');
                this.isEditing = false;
                this.currentMemberId = null;
            }

            populateMemberForm(memberId) {
                const member = this.familyMembers.find(m => m.id === memberId);
                if (!member) return;
                
                document.getElementById('memberId').value = member.id;
                document.getElementById('memberName').value = member.name;
                document.getElementById('memberRelationship').value = member.relationship;
                document.getElementById('memberBirthDate').value = member.birthDate;
                document.getElementById('memberGender').value = member.gender;
                document.getElementById('memberHealthStatus').value = member.healthStatus;
                document.getElementById('memberMedicalConditions').value = member.medicalConditions || '';
                document.getElementById('memberDoctorNotes').value = member.doctorNotes || '';
                document.getElementById('memberAllergies').value = member.allergies || '';
            }

            saveMember(e) {
                e.preventDefault();
                
                const memberData = {
                    id: this.isEditing ? this.currentMemberId : Date.now().toString(),
                    name: document.getElementById('memberName').value,
                    relationship: document.getElementById('memberRelationship').value,
                    birthDate: document.getElementById('memberBirthDate').value,
                    gender: document.getElementById('memberGender').value,
                    healthStatus: document.getElementById('memberHealthStatus').value,
                    medicalConditions: document.getElementById('memberMedicalConditions').value,
                    doctorNotes: document.getElementById('memberDoctorNotes').value,
                    allergies: document.getElementById('memberAllergies').value,
                    createdAt: this.isEditing ? this.familyMembers.find(m => m.id === this.currentMemberId).createdAt : new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
                
                if (this.isEditing) {
                    const index = this.familyMembers.findIndex(m => m.id === this.currentMemberId);
                    this.familyMembers[index] = memberData;
                } else {
                    this.familyMembers.push(memberData);
                }
                
                localStorage.setItem('familyMembers', JSON.stringify(this.familyMembers));
                this.loadFamilyMembers();
                this.closeMemberModal();
                
                alert(this.isEditing ? 'Đã cập nhật thông tin thành viên!' : 'Đã thêm thành viên mới!');
            }

            deleteMember(memberId) {
                if (confirm('Bạn có chắc chắn muốn xóa thành viên này?')) {
                    this.familyMembers = this.familyMembers.filter(m => m.id !== memberId);
                    localStorage.setItem('familyMembers', JSON.stringify(this.familyMembers));
                    
                    // Also remove associated vaccinations
                    this.vaccinations = this.vaccinations.filter(v => v.memberId !== memberId);
                    localStorage.setItem('vaccinations', JSON.stringify(this.vaccinations));
                    
                    this.loadFamilyMembers();
                    this.loadVaccinations();
                    alert('Đã xóa thành viên!');
                }
            }

            loadFamilyMembers() {
                const container = document.getElementById('familyMembersContainer');
                const emptyState = document.getElementById('emptyFamilyState');
                
                if (this.familyMembers.length === 0) {
                    container.innerHTML = '';
                    container.appendChild(emptyState);
                    emptyState.style.display = 'block';
                    return;
                }
                
                emptyState.style.display = 'none';
                
                const membersHtml = this.familyMembers.map(member => {
                    const age = this.calculateAge(member.birthDate);
                    const statusClass = `status-${member.healthStatus}`;
                    const statusText = this.getStatusText(member.healthStatus);
                    
                    return `
                        <div class="family-member">
                            <div class="member-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <h4>${member.name}</h4>
                            <p>${this.getRelationshipText(member.relationship)} • ${age} tuổi</p>
                            <div class="health-status ${statusClass}">${statusText}</div>
                            ${member.medicalConditions ? `<p style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--gray);">${this.truncateText(member.medicalConditions, 50)}</p>` : ''}
                            <div class="member-actions">
                                <button class="btn btn-outline" onclick="familyManager.openMemberModal('${member.id}')">
                                    <i class="fas fa-edit"></i> Sửa
                                </button>
                                <button class="btn btn-danger" onclick="familyManager.deleteMember('${member.id}')">
                                    <i class="fas fa-trash"></i> Xóa
                                </button>
                            </div>
                        </div>
                    `;
                }).join('');
                
                container.innerHTML = membersHtml;
            }

            openVaccinationModal() {
                if (this.familyMembers.length === 0) {
                    alert('Vui lòng thêm thành viên gia đình trước khi thêm lịch tiêm chủng');
                    return;
                }
                
                const modal = document.getElementById('vaccinationModal');
                const memberSelect = document.getElementById('vaccineMember');
                
                // Populate member options
                memberSelect.innerHTML = '<option value="">Chọn thành viên</option>';
                this.familyMembers.forEach(member => {
                    memberSelect.innerHTML += `<option value="${member.id}">${member.name}</option>`;
                });
                
                document.getElementById('vaccinationForm').reset();
                modal.classList.add('active');
            }

            closeVaccinationModal() {
                document.getElementById('vaccinationModal').classList.remove('active');
            }

            saveVaccination(e) {
                e.preventDefault();
                
                const vaccinationData = {
                    id: Date.now().toString(),
                    memberId: document.getElementById('vaccineMember').value,
                    vaccineName: document.getElementById('vaccineName').value,
                    vaccineDate: document.getElementById('vaccineDate').value,
                    vaccineDose: document.getElementById('vaccineDose').value,
                    status: document.getElementById('vaccineStatus').value,
                    notes: document.getElementById('vaccineNotes').value,
                    createdAt: new Date().toISOString()
                };
                
                this.vaccinations.push(vaccinationData);
                localStorage.setItem('vaccinations', JSON.stringify(this.vaccinations));
                this.loadVaccinations();
                this.closeVaccinationModal();
                
                alert('Đã thêm lịch tiêm chủng!');
            }

            deleteVaccination(vaccinationId) {
                if (confirm('Bạn có chắc chắn muốn xóa lịch tiêm chủng này?')) {
                    this.vaccinations = this.vaccinations.filter(v => v.id !== vaccinationId);
                    localStorage.setItem('vaccinations', JSON.stringify(this.vaccinations));
                    this.loadVaccinations();
                    alert('Đã xóa lịch tiêm chủng!');
                }
            }

            loadVaccinations() {
                const container = document.getElementById('vaccinationList');
                const emptyState = document.getElementById('emptyVaccinationState');
                
                if (this.vaccinations.length === 0) {
                    container.innerHTML = '';
                    container.appendChild(emptyState);
                    emptyState.style.display = 'block';
                    return;
                }
                
                emptyState.style.display = 'none';
                

                const sortedVaccinations = this.vaccinations.sort((a, b) => new Date(a.vaccineDate) - new Date(b.vaccineDate));
                
                const vaccinationsHtml = sortedVaccinations.map(vaccination => {
                    const member = this.familyMembers.find(m => m.id === vaccination.memberId);
                    const memberName = member ? member.name : 'Thành viên không xác định';
                    const statusClass = vaccination.status === 'completed' ? 'completed' : 'pending';
                    const statusText = vaccination.status === 'completed' ? 'Đã hoàn thành' : 'Sắp tới';
                    
                    const vaccineDate = new Date(vaccination.vaccineDate);
                    const today = new Date();
                    const isUpcoming = vaccineDate > today;
                    
                    return `
                        <div class="vaccine-item ${statusClass}">
                            <div>
                                <h5>${vaccination.vaccineName}</h5>
                                <p>${memberName} • ${vaccination.vaccineDose ? vaccination.vaccineDose + ' • ' : ''}${vaccineDate.toLocaleDateString('vi-VN')}</p>
                                ${vaccination.notes ? `<p style="margin-top: 0.5rem; font-size: 0.9rem;">${vaccination.notes}</p>` : ''}
                            </div>
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <span>${statusText}</span>
                                <button class="btn btn-danger" onclick="familyManager.deleteVaccination('${vaccination.id}')" style="padding: 5px 10px;">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    `;
                }).join('');
                
                container.innerHTML = vaccinationsHtml;
            }

            updateDashboard() {
                document.getElementById('familyCount').textContent = this.familyMembers.length;
                
                const healthyCount = this.familyMembers.filter(m => m.healthStatus === 'healthy').length;
                document.getElementById('healthyCount').textContent = healthyCount;
                
                const monitorCount = this.familyMembers.filter(m => m.healthStatus === 'monitor').length;
                document.getElementById('monitorCount').textContent = monitorCount;
                
                const upcomingVaccinations = this.vaccinations.filter(v => {
                    const vaccineDate = new Date(v.vaccineDate);
                    const today = new Date();
                    const nextWeek = new Date(today);
                    nextWeek.setDate(today.getDate() + 7);
                    return vaccineDate >= today && vaccineDate <= nextWeek && v.status !== 'completed';
                }).length;
                
                document.getElementById('vaccinationCount').textContent = upcomingVaccinations;
            }

            calculateAge(birthDate) {
                const today = new Date();
                const birth = new Date(birthDate);
                let age = today.getFullYear() - birth.getFullYear();
                const monthDiff = today.getMonth() - birth.getMonth();
                
                if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
                    age--;
                }
                
                return age;
            }

            getRelationshipText(relationship) {
                const relationships = {
                    'self': 'Bản thân',
                    'spouse': 'Vợ/Chồng',
                    'child': 'Con',
                    'parent': 'Bố/Mẹ',
                    'sibling': 'Anh/Chị/Em',
                    'grandparent': 'Ông/Bà',
                    'other': 'Khác'
                };
                
                return relationships[relationship] || relationship;
            }

            getStatusText(status) {
                const statuses = {
                    'healthy': 'Khỏe mạnh',
                    'monitor': 'Cần theo dõi',
                    'sick': 'Đang bệnh'
                };
                
                return statuses[status] || status;
            }

            truncateText(text, maxLength) {
                if (text.length <= maxLength) return text;
                return text.substring(0, maxLength) + '...';
            }
        }


        let familyManager;
        document.addEventListener('DOMContentLoaded', () => {
            familyManager = new FamilyHealthManager();
        });