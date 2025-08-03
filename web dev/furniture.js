// Get all category elements
const categories = document.querySelectorAll('.category');

// Function to create a new page
function createNewPage(id) {
    // Create a new HTML document
    const newDoc = document.implementation.createHTMLDocument(`${id} Page`);

    // Add some basic HTML to the new page
    newDoc.body.innerHTML = `
        <h1>Welcome to the ${id} Page</h1>
        <p>This is the ${id} page of Home Harbour.</p>
        <a href="index.html">Go back</a>`;

    // Return the new page
    return newDoc.documentElement.outerHTML;
}

// Add click event listener to each category
categories.forEach(category => {
    category.addEventListener('click', () => {
        // Get the id of the clicked category
        const id = category.getAttribute('id');

        // Create a new page for the clicked category
        const newPage = createNewPage(id);

        // Write the new page to a new window
        const newWindow = window.open();
        newWindow.document.write(newPage);
        newWindow.document.close();
    });
});
