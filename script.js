const display =
document.getElementById("display");

const buttons =
document.querySelectorAll(".buttons button");

buttons.forEach(button =>{
    button.addEventListener("click",() =>{
        if (button.textContent ==="C"){
            display.value = "";
        }else if (button.textContent === "X")
        {
            display.value = display.value.slice(0,-1);
        }
        else if(button.textContent === "="){
            try{
                if (display.value !== ""){
                    display.value = eval(display.value);
                }else{
                    display.value = "Error";
                }
            }catch {
                display.value = "Error";
            }
        }else{
        const lastoperator = Math.max(
            display.value.lastIndexOf("+"),
            display.value.lastIndexOf("-"),
            display.value.lastIndexOf("*"),
            display.value.lastIndexOf("/")
        );
        
        const currentnumber = display.value.slice(lastoperator + 1);
        
        if(button.textContent === "."&& currentnumber.includes(".")){
            return;
        }
        display.value += button.textContent;
        }
    });
});


    
    
        

    
