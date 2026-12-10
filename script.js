
// ======================================
// 1. DROPDOWN WITH DYNAMIC SELECTED TAGS
// ======================================

const dropdown = document.getElementById("myDropdown");

const container = document.getElementById("selectedContainer");

// Set prevents duplicate selections
const selectedItems = new Set();


dropdown.addEventListener("change", function () {

    const value = this.value;

    const text = this.options[this.selectedIndex].text;


    // Check if the option is already selected

    if (value && !selectedItems.has(value)) {

        selectedItems.add(value);


        // Create a new tag

        const tag = document.createElement("div");

        tag.className = "tag";


        // Create text safely

        const tagText = document.createElement("span");

        tagText.textContent = text;


        // Create remove button

        const removeButton = document.createElement("button");

        removeButton.type = "button";

        removeButton.textContent = "×";

        removeButton.title = "Remove";


        // Remove selected tag on clicking X

        removeButton.addEventListener("click", function () {

            selectedItems.delete(value);

            tag.remove();

        });


        // Add elements inside the tag

        tag.appendChild(tagText);

        tag.appendChild(removeButton);


        // Display tag inside container

        container.appendChild(tag);

    }


    // Reset dropdown to placeholder

    this.value = "";

});


// ======================================
// 2. PRICE RANGE OUTPUT
// ======================================

const priceRange = document.getElementById("max-price");

const priceOutput = document.getElementById("price-output");


priceRange.addEventListener("input", function () {

    priceOutput.textContent = this.value;

});


// ======================================
// 3. VOLUME RANGE OUTPUT
// ======================================

const volumeRange = document.getElementById("volume");

const volumeOutput = document.getElementById("volume-output");


volumeRange.addEventListener("input", function () {

    volumeOutput.textContent = this.value;

});
