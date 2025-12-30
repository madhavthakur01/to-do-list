
        // 1. Initialize Animation Library
        AOS.init();

        // 2. Date Setup
        const dateElement = document.getElementById('currentDate');
        const options = { weekday: 'long', month: 'short', day: 'numeric' };
        dateElement.innerText = new Date().toLocaleDateString('en-US', options);

        // 3. Variables
        const inputBox = document.getElementById("inputBox");
        const listContainer = document.getElementById("listContainer");
        const pendingCount = document.getElementById("pendingCount");

        // 4. Add Task Function
        function addTask() {
            if (inputBox.value === '') {
                // Agar khali hai to shake effect do
                inputBox.parentElement.style.transform = "translateX(10px)";
                setTimeout(() => inputBox.parentElement.style.transform = "translateX(0)", 200);
            } else {
                let li = document.createElement("li");
                li.className = "list-group-item";
                // AOS animation attribute add kiya task ke liye
                li.setAttribute("data-aos", "fade-left");
                
                li.innerHTML = `
                    <div class="d-flex align-items-center w-100">
                        <i class="fa-regular fa-circle check-icon"></i>
                        <span class="task-text">${inputBox.value}</span>
                    </div>
                    <i class="fa-solid fa-trash btn-delete"></i>
                `;

                listContainer.appendChild(li);
                inputBox.value = "";
                saveData();
                updateCount();
            }
        }

        // 5. Click Handler (Done / Delete)
        listContainer.addEventListener("click", function(e) {
            
            // Delete Logic
            if (e.target.classList.contains("btn-delete")) {
                let li = e.target.closest("li");
                // Remove animation
                li.style.transform = "translateX(100px)";
                li.style.opacity = "0";
                setTimeout(() => {
                    li.remove();
                    saveData();
                    updateCount();
                }, 300);
            }
            
            // Check Logic
            else {
                let li = e.target.closest("li");
                if (li) {
                    li.classList.toggle("completed");
                    let icon = li.querySelector(".check-icon");

                    if (li.classList.contains("completed")) {
                        // Icon change
                        icon.classList.remove("fa-circle");
                        icon.classList.add("fa-circle-check");
                        
                        // *** CONGRATULATIONS EFFECT ***
                        triggerConfetti();
                    } else {
                        // Icon revert
                        icon.classList.remove("fa-circle-check");
                        icon.classList.add("fa-circle");
                    }
                    saveData();
                    updateCount();
                }
            }
        });

        // 6. Enter Key se add karna
        inputBox.addEventListener("keypress", function(e) {
            if (e.key === "Enter") addTask();
        });

        // 7. Confetti Function (Celebration)
        function triggerConfetti() {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ffffff', '#ff3cac', '#2b86c5'] // Custom colors
            });
        }

        // 8. Update Pending Count
        function updateCount() {
            const count = listContainer.querySelectorAll("li:not(.completed)").length;
            pendingCount.innerText = count;
        }

        // 9. Local Storage Functions
        function saveData() {
            localStorage.setItem("premiumVibeTasks", listContainer.innerHTML);
        }

        function showTask() {
            listContainer.innerHTML = localStorage.getItem("premiumVibeTasks") || "";
            updateCount();
        }

        // Load data on start
        showTask();

        // 10. Clear All Tasks Function
function clearAll() {
    if (listContainer.innerHTML === "") return; // Agar pehle se khali hai
    
    if (confirm("Are you sure you want to delete all tasks? 🗑️")) {
        // Smooth exit animation for all items
        const items = listContainer.querySelectorAll('li');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.style.transform = "translateX(100px)";
                item.style.opacity = "0";
            }, index * 50); // Ek ek karke slide honge
        });

        setTimeout(() => {
            listContainer.innerHTML = "";
            saveData();
            updateCount();
        }, 400);
    }
}