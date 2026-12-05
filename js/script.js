var searchBox = document.getElementById("searchBox");
if (searchBox) {
    var modeFilter = document.getElementById("modeFilter");
    var resetButton = document.getElementById("resetButton");
    var resultCount = document.getElementById("resultCount");
    var routeRows = document.getElementById("routeTable").getElementsByTagName("tr");
    function filterRoutes() {
        var searchText = searchBox.value.toLowerCase();
        var mode = modeFilter.value.toLowerCase();
        var shown = 0;
        for (var i = 0; i < routeRows.length; i++) {
            var row = routeRows[i];
            var rowText = row.textContent.toLowerCase();
            var matchesSearch = rowText.indexOf(searchText) !== -1;
            var matchesMode = mode === "" || rowText.indexOf(mode) !== -1;
            if (matchesSearch && matchesMode) {
                row.style.display = "";
                shown++;
            } else {
                row.style.display = "none";
            }
        }
        resultCount.textContent = shown + " of " + routeRows.length + " routes";
    }
    searchBox.addEventListener("input", filterRoutes);
    modeFilter.addEventListener("change", filterRoutes);
    resetButton.addEventListener("click", function () {
        searchBox.value = "";
        modeFilter.value = "";
        filterRoutes();
    });
}
var calcButton = document.getElementById("calcButton");
if (calcButton) {
    var routeSelect = document.getElementById("routeSelect");
    var typeSelect = document.getElementById("typeSelect");
    var paxInput = document.getElementById("paxInput");
    var roundTrip = document.getElementById("roundTrip");
    calcButton.addEventListener("click", function () {
        var fare = parseInt(routeSelect.value);
        var discount = parseFloat(typeSelect.value);
        var passengers = parseInt(paxInput.value);
        var trips = 1;
        if (roundTrip.checked) {
            trips = 2;
        }
        if (isNaN(passengers)) {
            passengers = 1;
        }
        if (passengers < 1) {
            passengers = 1;
        }
        if (passengers > 20) {
            passengers = 20;
        }
        var discountedFare = fare * (1 - discount);
        var total = discountedFare * passengers * trips;
        var savings = fare * passengers * trips - total;
        var tripText = "one way";
        if (trips === 2) {
            tripText = "round trip";
        }
        var typeName = typeSelect.options[typeSelect.selectedIndex].text;
        document.getElementById("totalText").textContent = "₱" + total.toFixed(2);
        document.getElementById("detailText").textContent =
            passengers + " passenger(s), " + tripText + ", " + typeName;
        if (savings > 0) {
            document.getElementById("savingsText").textContent =
                "You saved ₱" + savings.toFixed(2) + " with the 20% discount.";
        } else {
            document.getElementById("savingsText").textContent = "";
        }
    });
}
var packBoxes = document.getElementsByClassName("pack-box");
if (packBoxes.length > 0) {
    var progressBar = document.getElementById("progressBar");
    var progressText = document.getElementById("progressText");
    function updateProgress() {
        var checked = 0;
        for (var i = 0; i < packBoxes.length; i++) {
            if (packBoxes[i].checked) {
                checked++;
            }
        }
        var percent = (checked / packBoxes.length) * 100;
        progressBar.style.width = percent + "%";
        progressText.textContent = checked + " of " + packBoxes.length + " items packed";
    }
    for (var i = 0; i < packBoxes.length; i++) {
        packBoxes[i].addEventListener("change", updateProgress);
    }
    updateProgress();
}
