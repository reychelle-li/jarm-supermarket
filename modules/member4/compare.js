"use strict";

// Day 1: native product selection. Comparison rendering follows in Day 2.
(async function initialiseComparator() {
    const fieldset = document.getElementById("product-selectors");
    const selectors = Array.from(fieldset.querySelectorAll("select"));
    const status = document.getElementById("compare-status");
    const list = document.getElementById("selected-products");
    const empty = document.getElementById("selection-empty");
    const currency = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

    try {
        const response = await fetch("../../assets/data/products.json");
        if (!response.ok) throw new Error("Product request failed");
        const products = await response.json();
        if (!Array.isArray(products) || products.length === 0 || products.some(product =>
            !product || typeof product.id !== "string" || typeof product.name !== "string" ||
            typeof product.category !== "string" || typeof product.price !== "number" ||
            !Number.isFinite(product.price) || typeof product.size !== "string"
        ) || new Set(products.map(product => product.id)).size !== products.length) {
            throw new Error("Invalid product data");
        }

        for (const select of selectors) {
            const groups = new Map();
            for (const product of products) {
                if (!groups.has(product.category)) {
                    const group = document.createElement("optgroup");
                    group.label = product.category;
                    groups.set(product.category, group);
                    select.append(group);
                }
                const option = document.createElement("option");
                option.value = product.id;
                option.textContent = `${product.name} — ${currency.format(product.price)} / ${product.size}`;
                groups.get(product.category).append(option);
            }
        }

        function updateSelection() {
            const ids = selectors.map(select => select.value).filter(Boolean);
            for (const select of selectors) {
                for (const option of select.options) {
                    option.disabled = Boolean(option.value && option.value !== select.value && ids.includes(option.value));
                }
            }
            list.replaceChildren();
            for (const id of ids) {
                const product = products.find(item => item.id === id);
                const item = document.createElement("li");
                item.textContent = `${product.name} — ${currency.format(product.price)} / ${product.size}`;
                list.append(item);
            }
            list.hidden = ids.length === 0;
            empty.hidden = ids.length > 0;
            status.textContent = ids.length < 2
                ? `${ids.length} of 3 products selected. Choose ${2 - ids.length} more to make a comparison.`
                : `${ids.length} of 3 products selected.`;
        }

        for (const select of selectors) select.addEventListener("change", updateSelection);
        fieldset.disabled = false;
        updateSelection();
    } catch (error) {
        status.textContent = "Products could not be loaded. Reload this page to try again, or browse the catalogue below.";
        console.error("Unable to initialise product comparison:", error);
    }
})();
