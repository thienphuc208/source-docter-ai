        let cart = [];
        let selectedDelivery = 'nhathuoc';

        function loadDiagnosisData() {
            const urlParams = new URLSearchParams(window.location.search);
            const diagnosis = urlParams.get('diagnosis');
            const symptoms = urlParams.get('symptoms');
            
            if (diagnosis && symptoms) {
                document.getElementById('diagnosisResult').textContent = 
                    `${decodeURIComponent(diagnosis)} - Triệu chứng: ${decodeURIComponent(symptoms)}`;
            }
        }

        function addToCart(name, price, type) {
            const existingItem = cart.find(item => item.name === name);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    type: type,
                    quantity: 1
                });
            }
            
            updateCartDisplay();
            showNotification(`Đã thêm ${name} vào giỏ hàng`);
        }

        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCartDisplay();
        }

        function updateCartDisplay() {
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');
            const checkoutBtn = document.getElementById('checkoutBtn');
            const emptyCart = document.getElementById('emptyCart');
            
            if (cart.length === 0) {
                emptyCart.style.display = 'block';
                cartTotal.textContent = '0 VNĐ';
                checkoutBtn.disabled = true;
                return;
            }
            
            emptyCart.style.display = 'none';
            
            let total = 0;
            let itemsHTML = '';
            
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                itemsHTML += `
                    <div class="cart-item">
                        <div>
                            <strong>${item.name}</strong>
                            <br>
                            <small>${item.price.toLocaleString()} VNĐ x ${item.quantity}</small>
                        </div>
                        <div>
                            <strong>${itemTotal.toLocaleString()} VNĐ</strong>
                            <br>
                            <button onclick="removeFromCart(${index})" style="background: none; border: none; color: var(--danger); cursor: pointer;">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
            });
            
            cartItems.innerHTML = itemsHTML;
            cartTotal.textContent = total.toLocaleString() + ' VNĐ';
            checkoutBtn.disabled = false;
        }

        function clearCart() {
            cart = [];
            updateCartDisplay();
            showNotification('Đã xóa giỏ hàng');
        }

        function selectDelivery(type) {
            selectedDelivery = type;
            document.querySelectorAll('.delivery-option').forEach(option => {
                option.classList.remove('selected');
            });
            event.currentTarget.classList.add('selected');
        }

        function requirePrescription(medName) {
            if (confirm(`Thuốc ${medName} cần đơn thuốc từ bác sĩ. Bạn có muốn kết nối với bác sĩ ngay bây giờ?`)) {
                window.location.href = 'r.html#telemedicine';
            }
        }

        function showDetails(medName) {
            alert(`Chi tiết thuốc: ${medName}\n\nThông tin chi tiết về thuốc sẽ được hiển thị tại đây.`);
        }

        function checkout() {
            if (cart.length === 0) {
                alert('Giỏ hàng trống!');
                return;
            }
            
            let prescriptionMeds = cart.filter(item => item.type === 'Kê đơn');
            
            if (prescriptionMeds.length > 0) {
                alert('Có thuốc kê đơn trong giỏ hàng. Vui lòng có đơn thuốc từ bác sĩ trước khi mua.');
                return;
            }
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            let deliveryFee = 0;
            
            if (selectedDelivery === 'giaohang') deliveryFee = 15000;
            if (selectedDelivery === 'tuvanyte') deliveryFee = 50000;
            
            const finalTotal = total + deliveryFee;
            
            alert(`Đặt hàng thành công!\n\nTổng tiền: ${finalTotal.toLocaleString()} VNĐ\nPhương thức: ${getDeliveryText(selectedDelivery)}\n\nCảm ơn bạn đã sử dụng dịch vụ!`);
            
            cart = [];
            updateCartDisplay();
        }

        function getDeliveryText(type) {
            switch(type) {
                case 'nhathuoc': return 'Mua tại nhà thuốc';
                case 'giaohang': return 'Giao hàng tận nơi';
                case 'tuvanyte': return 'Tư vấn y tế + Giao hàng';
                default: return 'Mua tại nhà thuốc';
            }
        }

        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--success);
                color: white;
                padding: 15px 20px;
                border-radius: var(--border-radius);
                box-shadow: var(--shadow-lg);
                z-index: 10000;
                animation: slideInRight 0.3s ease;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        document.addEventListener('DOMContentLoaded', function() {
            loadDiagnosisData();
            updateCartDisplay();
        });

        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);