/**
 * Formats a net transfer record value to a string with a sign and currency symbol.
 * @param {number|null} value - The net transfer record value to format.
 * @returns {string} The formatted net transfer record value.
 */
export function formatNetTransferRecord(value) {
    if (value === null || value === undefined) {
        return 'N/A';
    }

    const formattedValue = Math.abs(value).toLocaleString('en-US', {
        style: 'decimal',
        maximumFractionDigits: 1
    });

    const sign = value >= 0 ? '+' : '-';
    return `${sign}€${formattedValue}m`;
}

/**
 * Creates a throttled version of a function that will only be invoked at most once
 * every `limit` milliseconds.
 * @param {Function} func - The function to throttle.
 * @param {number} limit - The number of milliseconds to wait before allowing another invocation.
 * @returns {Function} The throttled function.
 */
export function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function () {
        const context = this;
        const args = arguments;
        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function () {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}

/**
 * Sets the text of the default option in a select element.
 * @param {HTMLSelectElement} dataSelect - The select element to update.
 * @param {string} text - The text to set for the default option.
 */
export function defaultValueSelect(dataSelect, text) {
    const defaultOption = dataSelect.querySelector('option[value=""]');
    if (defaultOption) {
        defaultOption.text = text;
    }
}