export default function main(){
    return(
        {
            id:"pwa",
            element:"button",
            style:`
                {
                    display:none;
                    margin:2% 0px;
                    padding:10px 15px;
                    border-radius:15px;
                    font-size:21px;
                    color:var(--colorWhite);
                    background:red;
                    box-shadow:0px 0px 0px 0px red;
                    cursor:pointer;
                    transition:box-shadow 0.5s;
                }
                :hover{
                    box-shadow:0px 0px 5px 4px red;
                }`,
            innerHTML:"Clique aqui para instalar",
            events:[
                {
                    target:"element",
                    type:"click",
                    function:async () => {
                        const navig = navigator.userAgent;
                        if(pwa != undefined){
                            //pwa.prompt()
                            //await pwa.userChoice
                        //}
                        //else if( /Safari/i.test(navig) && !/Chrome|CriOS|Edg|EdgiOS|FxiOS|OPR|Opera|Brave/i.test(navig) ){
                            const wName = "pwaWindow"
                            const w = cP(
                                {
                                    id:wName,
                                    element:"div",
                                    style:`
                                        {
                                            position:fixed;
                                            top:0%;
                                            left:0%;
                                            display:flex;
                                            justify-content:center;
                                            align-items:center;
                                            width:100%;
                                            height:100%;
                                            transform:scale(0);
                                            z-index:5;
                                            transition:all 0.5s;
                                        }`,
                                    children:[
                                        {
                                            element:"div",
                                            style:`
                                                {
                                                    width:50%;
                                                    height:50%;
                                                    background:green;
                                                }`,
                                            events:[
                                                {
                                                    target:"element",
                                                    type:"click",
                                                    function:async () => {
                                                        document.getElementById(wName).style = "transform:scale(0);"
                                                        document.getElementById("root").style = "opacity:1;"
                                                        await new Promise(resolve => setTimeout(resolve, 550))
                                                        document.body.removeChild(document.getElementById(wName))
                                                    }
                                                }
                                            ]
                                        }
                                    ],
                                },
                                undefined
                            )

                            document.body.appendChild(w)
                            await new Promise(resolve => setTimeout(resolve, 10))
                            w.style = "transform:scale(1);"
                            document.getElementById("root").style = "opacity:0.5;"
                        }
                        else{
                            alert("Dispositivo não compatível")
                        }
                    }
                }
            ]
        }
    )
}