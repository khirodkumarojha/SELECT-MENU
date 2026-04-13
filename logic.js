var SelectField = document.getElementById("selectField");

var SelectText = document.getElementById("selectText");
var options=document.getElementsByClassName("options");
var list=document.getElementById("list");
var arrowIcon=document.getElementById("arrowIcon");


SelectField.onclick = function(){
    list.classList.toggle("hide");
    arrowIcon.classList.toggle("rotate");
}

for(option of options){
    option.onclick=function(){
        SelectText.innerHTML = this.textContent;
         list.classList.toggle("hide");
         arrowIcon.classList.toggle("rotate");
    }
}