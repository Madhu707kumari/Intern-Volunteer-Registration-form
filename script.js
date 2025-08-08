 // Application storage
        let applications = JSON.parse(localStorage.getItem('applications') || '[]');
        let currentPage = 'home';

        // Initialize the app
        document.addEventListener('DOMContentLoaded', function() {
            showPage('home');
            updateApplicationsTable();
        });

        // Page navigation
        function showPage(page) {
            // Hide all pages
            document.querySelectorAll('.page-content').forEach(p => p.classList.add('hidden'));
            
            // Show selected page
            document.getElementById(page + '-page').classList.remove('hidden');
            
            // Update navigation
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('bg-indigo-600', 'text-white');
                btn.classList.add('text-gray-700');
            });
            
            currentPage = page;
            
            if (page === 'admin') {
                updateApplicationsTable();
            }
        }

        // Form submission
        document.getElementById('registration-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const application = {
                id: Date.now(),
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                applicationType: formData.get('applicationType'),
                areaOfInterest: formData.get('areaOfInterest'),
                startDate: formData.get('startDate'),
                hoursPerWeek: formData.get('hoursPerWeek'),
                motivation: formData.get('motivation'),
                experience: formData.get('experience'),
                submittedAt: new Date().toISOString(),
                status: 'pending'
            };

            applications.push(application);
            localStorage.setItem('applications', JSON.stringify(applications));
            
            // Show success message
            showSuccessMessage();
            
            // Reset form
            this.reset();
            
            // Redirect to home after 2 seconds
            setTimeout(() => {
                showPage('home');
            }, 2000);
        });

        // Show success message
        function showSuccessMessage() {
            const message = document.getElementById('success-message');
            message.classList.remove('hidden');
            setTimeout(() => {
                message.classList.add('hidden');
            }, 3000);
        }

        // Update applications table
        function updateApplicationsTable() {
            const tbody = document.getElementById('applications-table');
            const totalElement = document.getElementById('total-applications');
            
            totalElement.textContent = `${applications.length} Application${applications.length !== 1 ? 's' : ''}`;
            
            if (applications.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" class="px-6 py-12 text-center text-gray-500">
                            <div class="text-4xl mb-4">📋</div>
                            <p class="text-lg">No applications yet</p>
                            <p class="text-sm">Applications will appear here once submitted</p>
                        </td>
                    </tr>
                `;
                return;
            }

            tbody.innerHTML = applications.map(app => `
                <tr class="hover:bg-gray-50 transition-colors">
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                            <div class="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                                <span class="text-indigo-600 font-semibold">${app.firstName[0]}${app.lastName[0]}</span>
                            </div>
                            <div>
                                <div class="text-sm font-medium text-gray-900">${app.firstName} ${app.lastName}</div>
                                <div class="text-sm text-gray-500">${app.email}</div>
                            </div>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            app.applicationType === 'intern' 
                                ? 'bg-blue-100 text-blue-800' 
                                : 'bg-green-100 text-green-800'
                        }">
                            ${app.applicationType === 'intern' ? 'Internship' : 'Volunteer'}
                        </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                        ${app.areaOfInterest}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div>${app.hoursPerWeek || 'Not specified'}</div>
                        <div class="text-xs text-gray-500">${app.startDate ? new Date(app.startDate).toLocaleDateString() : 'Flexible'}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        ${new Date(app.submittedAt).toLocaleDateString()}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button onclick="viewApplication(${app.id})" class="text-indigo-600 hover:text-indigo-900 mr-3">View</button>
                        <button onclick="deleteApplication(${app.id})" class="text-red-600 hover:text-red-900">Delete</button>
                    </td>
                </tr>
            `).join('');
        }

        // Filter applications
        function filterApplications() {
            const typeFilter = document.getElementById('filter-type').value;
            const areaFilter = document.getElementById('filter-area').value;
            const searchTerm = document.getElementById('search-input').value.toLowerCase();
            
            const filteredApps = applications.filter(app => {
                const matchesType = !typeFilter || app.applicationType === typeFilter;
                const matchesArea = !areaFilter || app.areaOfInterest === areaFilter;
                const matchesSearch = !searchTerm || 
                    app.firstName.toLowerCase().includes(searchTerm) ||
                    app.lastName.toLowerCase().includes(searchTerm) ||
                    app.email.toLowerCase().includes(searchTerm);
                
                return matchesType && matchesArea && matchesSearch;
            });
            
            // Temporarily replace applications for display
            const originalApps = applications;
            applications = filteredApps;
            updateApplicationsTable();
            applications = originalApps;
        }

        // View application details
        function viewApplication(id) {
            const app = applications.find(a => a.id === id);
            if (!app) return;
            
            const modal = document.getElementById('detail-modal');
            const content = document.getElementById('modal-content');
            
            content.innerHTML = `
                <div class="space-y-6">
                    <div class="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 class="font-semibold text-gray-900 mb-2">Personal Information</h4>
                            <div class="space-y-2 text-sm">
                                <p><span class="font-medium">Name:</span> ${app.firstName} ${app.lastName}</p>
                                <p><span class="font-medium">Email:</span> ${app.email}</p>
                                <p><span class="font-medium">Phone:</span> ${app.phone}</p>
                            </div>
                        </div>
                        <div>
                            <h4 class="font-semibold text-gray-900 mb-2">Application Details</h4>
                            <div class="space-y-2 text-sm">
                                <p><span class="font-medium">Type:</span> ${app.applicationType === 'intern' ? 'Internship' : 'Volunteer'}</p>
                                <p><span class="font-medium">Area:</span> ${app.areaOfInterest}</p>
                                <p><span class="font-medium">Hours/Week:</span> ${app.hoursPerWeek || 'Not specified'}</p>
                                <p><span class="font-medium">Start Date:</span> ${app.startDate ? new Date(app.startDate).toLocaleDateString() : 'Flexible'}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <h4 class="font-semibold text-gray-900 mb-2">Motivation</h4>
                        <p class="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">${app.motivation}</p>
                    </div>
                    
                    ${app.experience ? `
                        <div>
                            <h4 class="font-semibold text-gray-900 mb-2">Experience</h4>
                            <p class="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">${app.experience}</p>
                        </div>
                    ` : ''}
                    
                    <div class="text-xs text-gray-500 border-t pt-4">
                        Submitted on ${new Date(app.submittedAt).toLocaleString()}
                    </div>
                </div>
            `;
            
            modal.classList.remove('hidden');
        }

        // Close modal
        function closeModal() {
            document.getElementById('detail-modal').classList.add('hidden');
        }

        // Delete application
        function deleteApplication(id) {
            if (confirm('Are you sure you want to delete this application?')) {
                applications = applications.filter(app => app.id !== id);
                localStorage.setItem('applications', JSON.stringify(applications));
                updateApplicationsTable();
            }
        }

        // Export applications
        function exportApplications() {
            if (applications.length === 0) {
                alert('No applications to export');
                return;
            }
            
            const csvContent = [
                ['Name', 'Email', 'Phone', 'Type', 'Area', 'Hours/Week', 'Start Date', 'Submitted'],
                ...applications.map(app => [
                    `${app.firstName} ${app.lastName}`,
                    app.email,
                    app.phone,
                    app.applicationType,
                    app.areaOfInterest,
                    app.hoursPerWeek || '',
                    app.startDate || '',
                    new Date(app.submittedAt).toLocaleDateString()
                ])
            ].map(row => row.join(',')).join('\n');
            
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `applications_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        }

        // Close modal when clicking outside
        document.getElementById('detail-modal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
        (function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'96bf1d68215ae3e2',t:'MTc1NDY1NzE2OS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();