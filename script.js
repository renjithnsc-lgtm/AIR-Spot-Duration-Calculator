document.addEventListener('DOMContentLoaded', () => {
    const numberInput = document.getElementById('numberInput');
    const warningMsg = document.getElementById('warningMsg');
    const calculateBtn = document.getElementById('calculateBtn');
    const quotientLabel = document.getElementById('quotientLabel');
    const remainderLabel = document.getElementById('remainderLabel');

    // --- Left Panel Logic ---
    numberInput.addEventListener('input', (e) => {
        validateNumericInput(e.target, warningMsg);
    });

    calculateBtn.addEventListener('click', () => {
        const inputValue = numberInput.value;

        if (inputValue === '') {
            showWarning(warningMsg, 'Please enter a number first.');
            return;
        }

        const number = parseInt(inputValue, 10);

        const quotient = Math.floor(number / 60);
        const remainder = number - (quotient * 60);

        quotientLabel.textContent = quotient;
        remainderLabel.textContent = remainder;
    });

    // --- Right Panel Logic (New) ---
    const programDurationInput = document.getElementById('programDurationInput');
    const warningMsgRight = document.getElementById('warningMsgRight');
    const calculateBtnRight = document.getElementById('calculateBtnRight');
    const programResultLabel = document.getElementById('programResultLabel');

    programDurationInput.addEventListener('input', (e) => {
        validateNumericInput(e.target, warningMsgRight);
    });

    calculateBtnRight.addEventListener('click', () => {
        const inputValue = programDurationInput.value;
        if (inputValue === '') {
            showWarning(warningMsgRight, 'Please enter duration.');
            return;
        }

        const number = parseInt(inputValue, 10);
        const result = number / 4;

        programResultLabel.textContent = result;

        programResultLabel.textContent = result;
    });

    // --- Sponsored Program 2 Logic (New) ---
    const sponsoredDurationInput2 = document.getElementById('sponsoredDurationInput2');
    const warningMsgSponsored2 = document.getElementById('warningMsgSponsored2');
    const calculateBtnSponsored2 = document.getElementById('calculateBtnSponsored2');
    const sponsorshipResultLabel = document.getElementById('sponsorshipResultLabel');

    sponsoredDurationInput2.addEventListener('input', (e) => {
        validateNumericInput(e.target, warningMsgSponsored2);
    });

    calculateBtnSponsored2.addEventListener('click', () => {
        const inputValue = sponsoredDurationInput2.value;
        if (inputValue === '') {
            showWarning(warningMsgSponsored2, 'Please enter duration.');
            return;
        }

        const number = parseInt(inputValue, 10);
        const result = number / 2;

        sponsorshipResultLabel.textContent = result;
    });

    // --- Top Dashboard Logic ---
    const totalSpot = document.getElementById('totalSpot');
    const warningMsgTotalSpot = document.getElementById('warningMsgTotalSpot');
    const totalCSUSpot = document.getElementById('totalCSUSpot');
    const warningMsgTotalCSUSpot = document.getElementById('warningMsgTotalCSUSpot');
    const totalLocalSpot = document.getElementById('totalLocalSpot');
    const warningMsgTotalLocalSpot = document.getElementById('warningMsgTotalLocalSpot');

    [
        { input: totalSpot, warning: warningMsgTotalSpot },
        { input: totalCSUSpot, warning: warningMsgTotalCSUSpot },
        { input: totalLocalSpot, warning: warningMsgTotalLocalSpot }
    ].forEach(pair => {
        pair.input.addEventListener('input', (e) => {
            validateNumericInput(e.target, pair.warning);
            calculateDashboardResult();
        });
    });

    function calculateDashboardResult() {
        const val1 = parseFloat(totalSpot.value);
        const val2 = parseFloat(totalCSUSpot.value);

        if (!isNaN(val1) && !isNaN(val2)) {
            // Logic: |Second textbox - First textbox|
            const result = Math.abs(val2 - val1);
            totalLocalSpot.value = result;
        } else {
            totalLocalSpot.value = '';
        }
    }

    // --- Helper Functions ---
    function validateNumericInput(inputElement, warningElement) {
        const value = inputElement.value;
        if (/[^0-9]/.test(value)) {
            showWarning(warningElement, 'Please enter numeric digits only!');
            inputElement.value = value.replace(/[^0-9]/g, '');
        } else {
            hideWarning(warningElement);
        }
    }

    function showWarning(element, text) {
        element.style.visibility = 'visible';
        element.textContent = text;
    }

    function hideWarning(element) {
        element.style.visibility = 'hidden';
    }
});
