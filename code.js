let scrollDiv = document.getElementById("scrolldiv");
let currentDataStartIndex = 0;
let data = [];
for (let i=0; i<200; i++) {
    data.push({data: "meow"+i, funcID: 0});
}

let dataToHTMLFuncs = [];
dataToHTMLFuncs[0] = (data)=>{
    let div = document.createElement("div");
    let p = document.createElement("p");
    p.innerText = data;
    div.appendChild(p);
    return div;
};

function dataToHTML(data){
    return dataToHTMLFuncs[data.funcID](data.data);
}

function appendDataToDiv(dataStartIndex, dataEndIndex){
    let div = document.createElement("div");
    let data2 = data.slice(dataStartIndex, dataEndIndex);
    for (let i=0; i<data2.length; i++) {
        div.appendChild(dataToHTML(data2[i]));
    }
    return div;
}

scrollDiv.appendChild(appendDataToDiv(0, 40));

scrollDiv.addEventListener("scroll", (event)=>{
    if (scrollDiv.scrollTop > 700 && currentDataStartIndex < data.length-40) {
        currentDataStartIndex += 10;
        scrollDiv.replaceChildren(appendDataToDiv(currentDataStartIndex, currentDataStartIndex+40));
        scrollDiv.scrollTop -= 400;
    } else if (scrollDiv.scrollTop < 200 && currentDataStartIndex > 9) {
        currentDataStartIndex -= 10;
        scrollDiv.replaceChildren(appendDataToDiv(currentDataStartIndex, currentDataStartIndex+40));
        scrollDiv.scrollTop += 400;
    }
});