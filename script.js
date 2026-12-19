document.querySelectorAll("[data-copy]").forEach(function (button) {
  var label = button.textContent;

  button.addEventListener("click", async function () {
    var text = button.getAttribute("data-copy");
    var result = "Copied";

    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      var field = document.createElement("textarea");
      field.value = text;
      document.body.appendChild(field);
      field.select();
      try {
        document.execCommand("copy");
      } catch (fallbackError) {
        result = "Copy failed";
      }
      document.body.removeChild(field);
    }

    button.textContent = result;
    setTimeout(function () {
      button.textContent = label;
    }, 1600);
  });
});
