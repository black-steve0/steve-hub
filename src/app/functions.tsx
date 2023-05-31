function tab(value: number) {
    let tabBox = document.getElementById("tabBox")

    tabBox?.style.visibility = "visible";
    document.documentElement.style.cssText = "--tab-position: " + value*100 + 10;
}