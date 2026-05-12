 setInterval(() => {
                const progress = document.querySelector('progress');
                if (progress.value < progress.max) {
                    progress.value += 10;
                } else {
                    progress.value = 0;
                }
            }, 200);

            document.querySelectorAll('button').forEach(button => {
                button.addEventListener('click', (e) => {
                    const output = document.querySelector('#output');
                    if(e.target.id === 'equalsign') {
                        const result = eval(output.value);
                        if (!isNaN(result)) {
                            output.value = result;
                        } else {
                            output.value = "syntax error";
                        }
                    }else {
                            output.value += e.target.textContent;
                    }
                    if(e.target.id === "clear"){
                        output.value = "";
                    }
        
            
                }
                );
            });


