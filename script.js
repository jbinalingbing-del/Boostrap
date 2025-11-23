/*
    Activity: "Bootstrap Bites" JavaScript
    
    This script will:
    1. Keep track of the total number of items ordered.
    2. Find all the "Add to Order" buttons on the page.
    3. Find the 'badge' in the navbar where the count is displayed.
    4. Add a 'click' event listener to each button.
    5. When a button is clicked, increment the order count and update the navbar badge.
*/

// Wait for the entire HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
`   `
    // 1. Initialize a variable to keep track of the order count
    let orderCount = 0;

    // 2. Select ALL buttons with the class '.add-to-order-btn'
    //    This returns a NodeList (like an array) of all matching buttons
    const allOrderButtons = document.querySelectorAll('.add-to-order-btn');

    // 3. Select the single 'span' element with the ID 'order-count'
    const orderCountBadge = document.getElementById('order-count');

    // 4. Loop through each button in the 'allOrderButtons' list
    allOrderButtons.forEach((button) => {
        
        // 5. Add a 'click' event listener to the *current* button in the loop
        button.addEventListener('click', () => {
            
            // 5a. When clicked, increment the orderCount variable
            orderCount = orderCount + 150; // or orderCount++;

            // 5b. Update the text content of the navbar badge to the new count
            orderCountBadge.textContent = orderCount;

            // (Optional) Change button text and disable it after clicking
            button.textContent = "Added!";
            button.classList.remove('btn-primary');
            button.classList.add('btn-success');
             button.disabled = true;
        });
    });

});