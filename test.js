  // Sample food data with more items for all categories
        const foodItems = [
            // Pizza items
            { id: 1, name: "Margherita Pizza", description: "Classic pizza with tomato sauce and mozzarella", price: "$12.99", category: "Pizza", rating: 4.5 },
            { id: 2, name: "Pepperoni Pizza", description: "Pizza with pepperoni and extra cheese", price: "$14.99", category: "Pizza", rating: 4.7 },
            { id: 3, name: "BBQ Chicken Pizza", description: "Pizza with BBQ sauce and grilled chicken", price: "$15.99", category: "Pizza", rating: 4.6 },
            { id: 4, name: "Vegetarian Pizza", description: "Pizza loaded with fresh vegetables", price: "$13.99", category: "Pizza", rating: 4.4 },
            { id: 5, name: "Hawaiian Pizza", description: "Pizza with ham and pineapple", price: "$14.49", category: "Pizza", rating: 4.2 },
            
            // Burger items
            { id: 6, name: "Veggie Burger", description: "Plant-based burger with fresh vegetables", price: "$10.99", category: "Burgers", rating: 4.3 },
            { id: 7, name: "Classic Cheeseburger", description: "Beef patty with cheese, lettuce and tomato", price: "$11.99", category: "Burgers", rating: 4.8 },
            { id: 8, name: "Bacon Burger", description: "Juicy burger with crispy bacon", price: "$13.99", category: "Burgers", rating: 4.9 },
            { id: 9, name: "Mushroom Swiss Burger", description: "Burger with sautéed mushrooms and Swiss cheese", price: "$12.99", category: "Burgers", rating: 4.7 },
            { id: 10, name: "Double Deluxe Burger", description: "Double beef patty with special sauce", price: "$15.99", category: "Burgers", rating: 4.9 },
            
            // Dessert items
            { id: 11, name: "Chocolate Sundae", description: "Vanilla ice cream with chocolate sauce", price: "$6.99", category: "Desserts", rating: 4.4 },
            { id: 12, name: "Strawberry Cheesecake", description: "Creamy cheesecake with strawberry topping", price: "$7.99", category: "Desserts", rating: 4.7 },
            { id: 13, name: "Tiramisu", description: "Classic Italian coffee-flavored dessert", price: "$8.49", category: "Desserts", rating: 4.8 },
            { id: 14, name: "Chocolate Lava Cake", description: "Warm chocolate cake with molten center", price: "$7.49", category: "Desserts", rating: 4.6 },
            { id: 15, name: "Apple Pie", description: "Homemade apple pie with cinnamon", price: "$6.99", category: "Desserts", rating: 4.5 },
            
            // Drink items
            { id: 16, name: "Fresh Lemonade", description: "Homemade lemonade with mint", price: "$4.99", category: "Drinks", rating: 4.5 },
            { id: 17, name: "Iced Coffee", description: "Cold brew coffee with cream", price: "$5.99", category: "Drinks", rating: 4.6 },
            { id: 18, name: "Fruit Smoothie", description: "Blended fruits with yogurt", price: "$6.99", category: "Drinks", rating: 4.6 },
            { id: 19, name: "Craft Soda", description: "Artisanal soda with natural flavors", price: "$4.49", category: "Drinks", rating: 4.3 },
            { id: 20, name: "Fresh Orange Juice", description: "Freshly squeezed orange juice", price: "$5.49", category: "Drinks", rating: 4.7 },
            
            // Chicken items
            { id: 21, name: "Fried Chicken Basket", description: "Crispy fried chicken with fries", price: "$12.99", category: "Chicken", rating: 4.8 },
            { id: 22, name: "Spicy Chicken Wings", description: "Crispy wings with spicy sauce", price: "$11.99", category: "Chicken", rating: 4.7 },
            { id: 23, name: "Grilled Chicken Sandwich", description: "Grilled chicken breast with veggies", price: "$10.99", category: "Chicken", rating: 4.5 },
            { id: 24, name: "Chicken Tenders", description: "Crispy chicken tenders with dipping sauce", price: "$9.99", category: "Chicken", rating: 4.6 },
            { id: 25, name: "BBQ Chicken Platter", description: "Grilled chicken with BBQ sauce and sides", price: "$14.99", category: "Chicken", rating: 4.8 },
            
            // Salad items
            { id: 26, name: "Grilled Chicken Salad", description: "Fresh greens with grilled chicken", price: "$10.99", category: "Salads", rating: 4.4 },
            { id: 27, name: "Caesar Salad", description: "Romaine lettuce with Caesar dressing", price: "$9.99", category: "Salads", rating: 4.5 },
            { id: 28, name: "Greek Salad", description: "Fresh vegetables with feta cheese", price: "$8.99", category: "Salads", rating: 4.6 },
            { id: 29, name: "Quinoa Salad", description: "Healthy quinoa with vegetables", price: "$9.49", category: "Salads", rating: 4.4 },
            { id: 30, name: "Cobb Salad", description: "Mixed greens with bacon and eggs", price: "$11.99", category: "Salads", rating: 4.7 },
            
            // Asian items
            { id: 31, name: "Chicken Fried Rice", description: "Stir-fried rice with chicken and vegetables", price: "$11.99", category: "Asian", rating: 4.6 },
            { id: 32, name: "Beef Lo Mein", description: "Noodles with beef and vegetables", price: "$12.99", category: "Asian", rating: 4.7 },
            { id: 33, name: "Vegetable Spring Rolls", description: "Crispy spring rolls with dipping sauce", price: "$6.99", category: "Asian", rating: 4.5 },
            { id: 34, name: "Sweet and Sour Chicken", description: "Crispy chicken in sweet and sour sauce", price: "$13.99", category: "Asian", rating: 4.8 },
            { id: 35, name: "Pad Thai", description: "Stir-fried rice noodles with shrimp", price: "$14.99", category: "Asian", rating: 4.9 },
            
            // Mexican items
            { id: 36, name: "Beef Tacos", description: "Soft tortillas with seasoned beef", price: "$9.99", category: "Mexican", rating: 4.7 },
            { id: 37, name: "Chicken Burrito", description: "Large burrito with chicken and rice", price: "$10.99", category: "Mexican", rating: 4.8 },
            { id: 38, name: "Vegetable Quesadilla", description: "Grilled tortilla with cheese and vegetables", price: "$8.99", category: "Mexican", rating: 4.5 },
            { id: 39, name: "Nachos Supreme", description: "Crispy nachos with toppings", price: "$11.99", category: "Mexican", rating: 4.6 },
            { id: 40, name: "Chicken Enchiladas", description: "Corn tortillas with chicken and sauce", price: "$12.99", category: "Mexican", rating: 4.7 }
        ];

        // User management
        let currentUser = null;
        let users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Search and filter state
        let currentCategory = 'all';
        let currentSearchTerm = '';
        let currentPage = 1;
        const itemsPerPage = 8;

        // Loader functionality
        window.addEventListener('load', function() {
            const loader = document.getElementById('loader');
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    // Initialize the food grid after loader is hidden
                    renderFoodItems();
                    setupPagination();
                    checkLoginStatus();
                }, 800);
            }, 3000);
        });

        // Check if user is logged in
        function checkLoginStatus() {
            const savedUser = localStorage.getItem('currentUser');
            if (savedUser) {
                currentUser = JSON.parse(savedUser);
                updateUIForLoggedInUser();
            }
        }

        // Update UI when user logs in
        function updateUIForLoggedInUser() {
            document.getElementById('authButtons').style.display = 'none';
            document.getElementById('userMenu').style.display = 'flex';
            document.getElementById('userName').textContent = currentUser.name;
            document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
            showToast(`Welcome back, ${currentUser.name}!`, 'success');
        }

        // Update UI when user logs out
        function updateUIForLoggedOutUser() {
            document.getElementById('authButtons').style.display = 'flex';
            document.getElementById('userMenu').style.display = 'none';
            showToast('You have been logged out', 'success');
        }

        // Header scroll effect
        let lastScrollTop = 0;
        const header = document.getElementById('header');
        
        window.addEventListener('scroll', function() {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                header.classList.add('hidden');
            } else {
                header.classList.remove('hidden');
            }
            
            lastScrollTop = scrollTop;
        });

        // Modal functionality
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        const closeButtons = document.querySelectorAll('.close-modal');
        const switchToSignup = document.getElementById('switchToSignup');
        const switchToLogin = document.getElementById('switchToLogin');
        const logoutBtn = document.getElementById('logoutBtn');

        // Open modals
        loginBtn.addEventListener('click', () => {
            loginModal.classList.add('active');
        });

        signupBtn.addEventListener('click', () => {
            signupModal.classList.add('active');
        });

        // Close modals
        closeButtons.forEach(button => {
            button.addEventListener('click', () => {
                loginModal.classList.remove('active');
                signupModal.classList.remove('active');
                clearFormErrors();
            });
        });

        // Switch between modals
        switchToSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.classList.remove('active');
            signupModal.classList.add('active');
            clearFormErrors();
        });

        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupModal.classList.remove('active');
            loginModal.classList.add('active');
            clearFormErrors();
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
                clearFormErrors();
            }
            if (e.target === signupModal) {
                signupModal.classList.remove('active');
                clearFormErrors();
            }
        });

        // Clear form errors
        function clearFormErrors() {
            document.querySelectorAll('.error-message').forEach(error => {
                error.classList.remove('show');
            });
            document.querySelectorAll('.form-control').forEach(input => {
                input.classList.remove('error');
            });
        }

        // Login form submission
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            clearFormErrors();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            let isValid = true;
            
            // Email validation
            if (!validateEmail(email)) {
                document.getElementById('loginEmailError').classList.add('show');
                document.getElementById('loginEmail').classList.add('error');
                isValid = false;
            }
            
            // Password validation
            if (password.length < 6) {
                document.getElementById('loginPasswordError').classList.add('show');
                document.getElementById('loginPassword').classList.add('error');
                isValid = false;
            }
            
            if (!isValid) return;
            
            // Check if user exists
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                loginModal.classList.remove('active');
                this.reset();
                updateUIForLoggedInUser();
            } else {
                showToast('Invalid email or password', 'error');
            }
        });

        // Signup form submission
        document.getElementById('signupForm').addEventListener('submit', function(e) {
            e.preventDefault();
            clearFormErrors();
            
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirm').value;
            let isValid = true;
            
            // Name validation
            if (name.trim() === '') {
                document.getElementById('signupNameError').classList.add('show');
                document.getElementById('signupName').classList.add('error');
                isValid = false;
            }
            
            // Email validation
            if (!validateEmail(email)) {
                document.getElementById('signupEmailError').classList.add('show');
                document.getElementById('signupEmail').classList.add('error');
                isValid = false;
            }
            
            // Check if email already exists
            if (users.find(u => u.email === email)) {
                document.getElementById('signupEmailError').textContent = 'Email already exists';
                document.getElementById('signupEmailError').classList.add('show');
                document.getElementById('signupEmail').classList.add('error');
                isValid = false;
            }
            
            // Password validation
            if (password.length < 6) {
                document.getElementById('signupPasswordError').classList.add('show');
                document.getElementById('signupPassword').classList.add('error');
                isValid = false;
            }
            
            // Confirm password validation
            if (password !== confirmPassword) {
                document.getElementById('signupConfirmError').classList.add('show');
                document.getElementById('signupConfirm').classList.add('error');
                isValid = false;
            }
            
            if (!isValid) return;
            
            // Create new user
            const newUser = {
                id: Date.now(),
                name: name,
                email: email,
                password: password
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            currentUser = newUser;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            signupModal.classList.remove('active');
            this.reset();
            updateUIForLoggedInUser();
            showToast('Account created successfully!', 'success');
        });

        // Logout functionality
        logoutBtn.addEventListener('click', function() {
            currentUser = null;
            localStorage.removeItem('currentUser');
            updateUIForLoggedOutUser();
        });

        // Category selection
        const categoryCards = document.querySelectorAll('.category-card');
        categoryCards.forEach(card => {
            card.addEventListener('click', function() {
                categoryCards.forEach(c => c.classList.remove('active'));
                this.classList.add('active');
                currentCategory = this.getAttribute('data-category');
                currentPage = 1;
                renderFoodItems();
                setupPagination();
                showToast(`Showing ${currentCategory === 'all' ? 'all items' : currentCategory + ' items'}`, 'success');
            });
        });

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        function performSearch() {
            currentSearchTerm = searchInput.value.trim().toLowerCase();
            currentPage = 1;
            renderFoodItems();
            setupPagination();
            
            if (currentSearchTerm) {
                showToast(`Search results for "${currentSearchTerm}"`, 'success');
            }
        }

        // Filter food items based on category and search
        function getFilteredFoodItems() {
            let filteredItems = foodItems;
            
            // Filter by category
            if (currentCategory !== 'all') {
                filteredItems = filteredItems.filter(item => item.category === currentCategory);
            }
            
            // Filter by search term
            if (currentSearchTerm) {
                filteredItems = filteredItems.filter(item => 
                    item.name.toLowerCase().includes(currentSearchTerm) || 
                    item.description.toLowerCase().includes(currentSearchTerm)
                );
            }
            
            return filteredItems;
        }

        // Render food items
        function renderFoodItems() {
            const foodGrid = document.getElementById('foodGrid');
            foodGrid.innerHTML = '';
            
            const filteredItems = getFilteredFoodItems();
            const startIndex = (currentPage - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const pageItems = filteredItems.slice(startIndex, endIndex);
            
            if (pageItems.length === 0) {
                const noResults = document.createElement('div');
                noResults.className = 'no-results';
                noResults.innerHTML = `
                    <i class="fas fa-search"></i>
                    <h3>No food items found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                `;
                foodGrid.appendChild(noResults);
                return;
            }
            
            pageItems.forEach(item => {
                const foodCard = document.createElement('div');
                foodCard.className = 'food-card';
                foodCard.innerHTML = `
                    <div class="food-img" style="background-color: ${getRandomColor()}">
                        <i class="fas fa-${getFoodIcon(item.category)}"></i>
                    </div>
                    <div class="food-content">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                        <div class="food-meta">
                            <div class="price">${item.price}</div>
                            <div class="rating">
                                ${getStarRating(item.rating)}
                            </div>
                        </div>
                        <button class="add-to-cart" data-id="${item.id}">
                            <i class="fas fa-plus"></i> Add to Cart
                        </button>
                    </div>
                `;
                foodGrid.appendChild(foodCard);
                
                // Add to cart functionality
                const addToCartBtn = foodCard.querySelector('.add-to-cart');
                addToCartBtn.addEventListener('click', function() {
                    if (!currentUser) {
                        showToast('Please login to add items to cart', 'error');
                        loginModal.classList.add('active');
                        return;
                    }
                    
                    const cartCount = document.querySelector('.cart-count');
                    let count = parseInt(cartCount.textContent);
                    cartCount.textContent = count + 1;
                    
                    // Animation effect
                    this.innerHTML = '<i class="fas fa-check"></i> Added!';
                    setTimeout(() => {
                        this.innerHTML = '<i class="fas fa-plus"></i> Add to Cart';
                    }, 1500);
                    
                    showToast(`${item.name} added to cart!`, 'success');
                });
            });
            
            // Animate food cards on scroll
            const foodCards = document.querySelectorAll('.food-card');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.1 });
            
            foodCards.forEach(card => {
                observer.observe(card);
            });
        }

        // Pagination setup
        function setupPagination() {
            const filteredItems = getFilteredFoodItems();
            const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
            const paginationContainer = document.getElementById('pagination');
            
            paginationContainer.innerHTML = '';
            
            if (totalPages <= 1) return;
            
            for (let i = 1; i <= totalPages; i++) {
                const pageBtn = document.createElement('div');
                pageBtn.className = 'page-btn' + (i === currentPage ? ' active' : '');
                pageBtn.textContent = i;
                pageBtn.addEventListener('click', function() {
                    currentPage = i;
                    document.querySelectorAll('.page-btn').forEach(btn => {
                        btn.classList.remove('active');
                    });
                    this.classList.add('active');
                    renderFoodItems();
                });
                
                paginationContainer.appendChild(pageBtn);
            }
        }

        // Helper functions
        function getRandomColor() {
            const colors = ['#ff6b6b', '#4ecdc4', '#ffd166', '#06d6a0', '#118ab2', '#ef476f'];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        function getFoodIcon(category) {
            const icons = {
                'Pizza': 'pizza-slice',
                'Burgers': 'hamburger',
                'Desserts': 'ice-cream',
                'Drinks': 'glass-martini-alt',
                'Chicken': 'drumstick-bite',
                'Salads': 'leaf',
                'Asian': 'bowl-rice',
                'Mexican': 'pepper-hot'
            };
            return icons[category] || 'utensils';
        }

        function getStarRating(rating) {
            let stars = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= Math.floor(rating)) {
                    stars += '<i class="fas fa-star"></i>';
                } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
                    stars += '<i class="fas fa-star-half-alt"></i>';
                } else {
                    stars += '<i class="far fa-star"></i>';
                }
            }
            return stars;
        }

        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        function showToast(message, type) {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.className = `toast ${type}`;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }