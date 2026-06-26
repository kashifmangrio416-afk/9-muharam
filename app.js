
   
        // Standardized and uniform data matrix configuration array
        const ecomData = [
            {
                name: "Classic Prime Burger",
                category: "Fast Food",
                price: 350,
                image: "https://static.vecteezy.com/system/resources/previews/030/683/548/large_2x/burgers-high-quality-4k-hdr-free-photo.jpg"
            },
            {
                name: "Premium Zinger Burger",
                category: "Fast Food",
                price: 750,
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop"
            },
            {
                name: "Zinger Burger Mega Deal",
                category: "Fast Food",
                price: 1050,
                image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600&auto=format&fit=crop"
            }, 
            {
                name: "Traditional Desi Food Deal",
                category: "Desi Food",
                price: 2000,
                image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop"
            }, 
            {
                name: "Special Karahi Combo",
                category: "Desi Food",
                price: 2400,
                image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=600&auto=format&fit=crop"
            }, 
            {
                name: "Artisan Brewed Coffee",
                category: "coffee",
                price: 450,
                image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop"
            }, 
            {
                name: "Premium Karak Elaichi Tea",
                category: "Tea",
                price: 150,
                image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop"
            }
        ];

        const showContainer = document.getElementById("showData");
        const btnsContainer = document.getElementById("btns");
        const categoryNames = ["All", "Fast Food", "Desi Food", "coffee", "Tea"];

        function showEcomCard(selectedCategory) {
            showContainer.innerHTML = "";
            
            // Manage Active Class States across the tab layout buttons safely
            const buttons = btnsContainer.getElementsByClassName("btn-filter");
            for (let btn of buttons) {
                if (btn.innerText.trim() === selectedCategory) {
                    btn.classList.add("active");
                } else {
                    btn.classList.remove("active");
                }
            }

            // Loop and target dynamic criteria parameters injection
            for (var i = 0; i < ecomData.length; i++) {
                if (ecomData[i].category === selectedCategory || selectedCategory === "All") {
                    
                    var card = document.createElement("div");
                    card.className = "Card";

                    card.innerHTML = `
                        <div class="image-wrapper">
                            <img src="${ecomData[i].image}" alt="${ecomData[i].name}" loading="lazy">
                        </div>
                        <div class="Card-details">
                            <span class="Card-Category">${ecomData[i].category}</span>
                            <h3 class="Card-name">${ecomData[i].name}</h3>
                            <p class="Card-price">Rs. ${ecomData[i].price}</p>
                        </div>
                    `;
                    
                    showContainer.appendChild(card);
                }
            }
        }

        function createFilterButtons() {
            btnsContainer.innerHTML = "";
            for (var i = 0; i < categoryNames.length; i++) {
                (function(currentCat) {
                    var btn = document.createElement("button");
                    btn.className = "btn-filter";
                    btn.innerText = currentCat;
                    
                    // Native safe interaction assigning cleanly via reference closures
                    btn.onclick = function() {
                        showEcomCard(currentCat);
                    };
                    
                    btnsContainer.appendChild(btn);
                })(categoryNames[i]);
            }
        }

        // Initialize execution setup sequence context
        createFilterButtons();
        showEcomCard("All");
