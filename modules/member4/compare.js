"use strict";

(async function initialiseComparator() {
    const fieldset = document.getElementById("product-selectors");
    const selectors = Array.from(fieldset.querySelectorAll("select"));
    const status = document.getElementById("compare-status");
    const list = document.getElementById("selected-products");
    const clearButton = document.getElementById("clear-comparison");
    const empty = document.getElementById("selection-empty");
    const results = document.getElementById("comparison-results");
    const head = document.getElementById("comparison-head");
    const body = document.getElementById("comparison-body");
    const warning = document.getElementById("nutrition-warning");
    const currency = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
    const unknown = "Not specified";

    const text = value => typeof value === "string" && value.trim() ? value.trim() : unknown;
    const validNumber = value => typeof value === "number" && Number.isFinite(value) && value >= 0;
    const price = product => validNumber(product.price) && product.currency === "GBP"
        ? currency.format(product.price) : unknown;
    const label = value => value.replaceAll("-", " ").replace(/^./, letter => letter.toUpperCase());
    function formatList(value) {
        if (!Array.isArray(value) || value.some(item => typeof item !== "string" || !item.trim())) return unknown;
        return value.length ? value.map(item => label(item.trim())).join(", ") : "None listed";
    }
    const certification = value => value === true ? "Certified" : value === false ? "Not certified" : unknown;
    // Unsupported bases are not guessed or converted between mass and volume.
    const basis = product => product.nutritionPer === "100g" ? "100 g"
        : product.nutritionPer === "100ml" ? "100 ml" : unknown;
    const nutrient = (product, key, unit) => validNumber(product.nutrition?.[key])
        ? `${product.nutrition[key]} ${unit}` : unknown;

    const rows = [
        ["Price per pack", price],
        ["Pack size", product => text(product.size)],
        ["Availability", product => product.inStock === true ? "In stock" : product.inStock === false ? "Out of stock" : unknown],
        ["Dietary information", product => formatList(product.dietary)],
        ["Declared allergens", product => formatList(product.allergens)],
        ["May contain", product => formatList(product.mayContain)],
        ["Halal certification", product => certification(product.religiousCertifications?.halal)],
        ["Kosher certification", product => certification(product.religiousCertifications?.kosher)],
        ["Nutrition values per", basis],
        ["Energy (kcal)", product => nutrient(product, "energyKcal", "kcal")],
        ["Fat (g)", product => nutrient(product, "fatG", "g")],
        ["Of which saturates (g)", product => nutrient(product, "saturatesG", "g")],
        ["Carbohydrates (g)", product => nutrient(product, "carbohydratesG", "g")],
        ["Of which sugars (g)", product => nutrient(product, "sugarsG", "g")],
        ["Fibre (g)", product => nutrient(product, "fibreG", "g")],
        ["Protein (g)", product => nutrient(product, "proteinG", "g")],
        ["Salt (g)", product => nutrient(product, "saltG", "g")]
    ];

    // Keep the changing table outside the live region to avoid reading every cell on each change.
    function renderComparison(selected) {
        head.replaceChildren();
        body.replaceChildren();
        warning.textContent = "";
        warning.hidden = true;
        results.hidden = selected.length < 2;
        if (results.hidden) return;

        const headerRow = document.createElement("tr");
        for (const title of ["Product information", ...selected.map(product => product.name)]) {
            const cell = document.createElement("th");
            cell.scope = "col";
            cell.textContent = title;
            headerRow.append(cell);
        }
        head.append(headerRow);

        for (const [title, format] of rows) {
            const row = document.createElement("tr");
            const header = document.createElement("th");
            header.scope = "row";
            header.textContent = title;
            row.append(header);
            for (const product of selected) {
                const cell = document.createElement("td");
                cell.textContent = format(product);
                row.append(cell);
            }
            body.append(row);
        }

        const bases = selected.map(basis);
        if (bases.includes(unknown) || new Set(bases).size > 1) {
            warning.hidden = false;
            warning.textContent = "Nutrition measurement bases differ or are not specified. These values are not directly comparable; check each product’s basis and packaging.";
        }
    }

    try {
        const response = await fetch("../../assets/data/products.json");
        if (!response.ok) throw new Error("Product request failed");
        const products = await response.json();
        // Identity is required; optional facts may be absent and are displayed as unknown.
        if (!Array.isArray(products) || products.length < 2 || products.some(product =>
            !product || text(product.id) === unknown || text(product.name) === unknown
        ) || new Set(products.map(product => product.id)).size !== products.length) {
            throw new Error("Invalid product data");
        }
        const byId = new Map(products.map(product => [product.id, product]));
        const previous = new Map(selectors.map(select => [select, ""]));

        for (const select of selectors) {
            const groups = new Map();
            for (const product of products) {
                const category = text(product.category);
                if (!groups.has(category)) {
                    const group = document.createElement("optgroup");
                    group.label = category;
                    groups.set(category, group);
                    select.append(group);
                }
                const option = document.createElement("option");
                option.value = product.id;
                option.textContent = `${product.name} — ${price(product)} / ${text(product.size)}`;
                groups.get(category).append(option);
            }
        }

        function updateSelection(event, actionMessage = "") {
            const changed = event?.target;
            let selectionError = "";
            if (changed && changed.value && (!byId.has(changed.value) || selectors.some(select =>
                select !== changed && select.value === changed.value))) {
                changed.value = previous.get(changed);
                selectionError = "Choose a different valid product in each slot. Your previous selection has been kept. ";
            }
            const ids = selectors.map(select => select.value).filter(Boolean);
            const selected = ids.map(id => byId.get(id));
            for (const select of selectors) {
                previous.set(select, select.value);
                for (const option of select.options) {
                    option.disabled = Boolean(option.value && option.value !== select.value && ids.includes(option.value));
                }
            }
            list.replaceChildren();
            for (const product of selected) {
                const item = document.createElement("li");
                const summary = document.createElement("span");
                summary.textContent = `${product.name} — ${price(product)} / ${text(product.size)}`;
                const removeButton = document.createElement("button");
                removeButton.type = "button";
                removeButton.textContent = "Remove";
                removeButton.setAttribute("aria-label", `Remove ${product.name} from comparison`);
                removeButton.addEventListener("click", () => {
                    const slot = selectors.find(select => select.value === product.id);
                    slot.value = "";
                    updateSelection(undefined, `${product.name} removed. `);
                    // The activated button no longer exists; return to its product slot.
                    slot.focus();
                });
                item.append(summary, removeButton);
                list.append(item);
            }
            list.hidden = ids.length === 0;
            empty.hidden = ids.length > 0;
            clearButton.hidden = ids.length === 0;
            renderComparison(selected);
            status.textContent = selectionError + actionMessage + (ids.length < 2
                ? `${ids.length} of 3 products selected. Choose ${2 - ids.length} more to make a comparison.`
                : `Comparing ${ids.length} products. The comparison table is below.`);
        }

        for (const select of selectors) select.addEventListener("change", updateSelection);
        clearButton.addEventListener("click", () => {
            for (const select of selectors) select.value = "";
            updateSelection(undefined, "All products cleared. ");
            selectors[0].focus();
        });
        fieldset.disabled = false;
        updateSelection();
    } catch (error) {
        fieldset.disabled = true;
        results.hidden = true;
        status.textContent = "Products could not be loaded. Reload this page to try again, or browse the catalogue below.";
        console.error("Unable to initialise product comparison:", error);
    }
})();
