function showOption(option) {
        document.getElementById("output").innerText = "You selected: " + option;
    }
  function toggleDropdown() {
        const dropdown = document.getElementById('cancelDropdown');
        dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
    }

    function cancelOrder(reason) {
        const message = document.getElementById('cancelMessage');
        const reasonSpan = document.getElementById('cancelReason');
        
        reasonSpan.textContent = reason;
        message.style.display = 'block';

        // Sembunyikan dropdown setelah dipilih
        document.getElementById('cancelDropdown').style.display = 'none';
    }


function toggleDropdownovo() {
        const dropdown = document.getElementById('cancelDropdownovo');
        dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
    }

    function cancelOrderovo(reason) {
        const message = document.getElementById('cancelMessageovo');
        const reasonSpan = document.getElementById('cancelReasonovo');
        
        reasonSpan.textContent = reason;
        message.style.display = 'block';

        // Sembunyikan dropdown setelah dipilih
        document.getElementById('cancelDropdownovo').style.display = 'none';
    }
