
    var dropdownBuy = document.getElementById("myDropdownbuy");
    var dropdownSell = document.getElementById("myDropdownsell");
    var dropdownRent = document.getElementById("myDropdownrent");
    var dropdownMenu = document.getElementById("myDropdown");

    function hideAllDropdowns() {
        dropdownBuy.classList.remove('showbuy');
        dropdownSell.classList.remove('showsell');
        dropdownRent.classList.remove('showrent');
        dropdownMenu.classList.remove('showmenu');
    }

    /* When the user clicks on the button, 
    toggle between hiding and showing the dropdown content of Buy */
    function myFunctionbuy() {
        hideAllDropdowns();
        dropdownBuy.classList.toggle("showbuy");
    }

    /* When the user clicks on the button, 
    toggle between hiding and showing the dropdown content of Sell */
    function myFunctionsell() {
        hideAllDropdowns();
        dropdownSell.classList.toggle("showsell");
    }

    /* When the user clicks on the button, 
    toggle between hiding and showing the dropdown content of Rent */
    function myFunctionrent() {
        hideAllDropdowns();
        dropdownRent.classList.toggle("showrent");
    }

    /* When the user clicks on the button, 
    toggle between hiding and showing the dropdown content of Menu */
    function myFunctionmenu() {
        hideAllDropdowns();
        dropdownMenu.classList.toggle("showmenu");
    }

    // Close the dropdown if the user clicks outside of it
    window.onclick = function (event) {
        if (
            !event.target.matches('.dropbtn-buy') &&
            !event.target.matches('.dropbtn-sell') &&
            !event.target.matches('.dropbtn-rent') &&
            !event.target.matches('.dropbtn')
        ) {
            hideAllDropdowns();
        }
    }

