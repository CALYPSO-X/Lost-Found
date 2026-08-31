const reportForm = document.getElementById("reportForm");

if (reportForm) {

    reportForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const formData = new FormData(reportForm);

        const report = {
            type: formData.get("reportType"),
            itemName: formData.get("itemName"),
            category: formData.get("category"),
            date: formData.get("date"),
            location: formData.get("location"),
            description: formData.get("description")
        };

        console.log("Report:", report);

        alert("Report submitted successfully!");

        reportForm.reset();

    });

}