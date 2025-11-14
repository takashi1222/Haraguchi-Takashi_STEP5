var button=document.getElementById("button");
var input=document.getElementById("input");
var output=document.getElementById("output");
var changeColor=document.getElementById("backgroundColor");
var textTable=document.getElementById("textTable");
const max_text=3;
//body全体に反映させる
var bodyElement=document.body;
//今の色が何番目か記憶させる
var colorIndex=0;
const colors=["#87cefa", "#90ee90", "#f08080"];


button.addEventListener("click",function(){
    //テキストボックスの内容を取得
    var text=input.value;

    output.textContent=text;

    output.classList.toggle("highlight");

     //入力がない時のコメント
    if(text.trim() === ""){
        alert("入力値が空です。");
        return;
        }

        var newRow=textTable.insertRow();

        var textCell=newRow.insertCell(0);
        textCell.textContent=text;
        var deleteCell=newRow.insertCell(1);

        var deleteButton=document.createElement("button");
        //テーブルから削除
        deleteButton.textContent="削除";
        deleteCell.appendChild(deleteButton);

        deleteButton.addEventListener("click",function(){
            newRow.remove();

        });
        input.value="";

        if(textTable.rows.length > max_text){
            //0行目から削除
            textTable.deleteRow(0);
        }

    });


changeColor.addEventListener("click",function(){
        bodyElement.style.backgroundColor=colors[colorIndex];
        //循環させるため
        colorIndex++;
        if(colorIndex===colors.length){
            colorIndex=0;
        }
    });

    for (let i=1; i <= 5; i++){
        console.log("ループ回数:"+i);
    }
