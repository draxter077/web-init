async function pwaWindow(innerHTML){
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
		    innerHTML:innerHTML,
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

export default function main(){
    if('serviceWorker' in navigator) window.addEventListener('load', async () => {await navigator.serviceWorker.register('./sw.js')})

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
		    opacity:0;
                    cursor:pointer;
                    transition:all 0.5s;
                }
                :hover{
                    box-shadow:0px 0px 5px 4px red;
                }`,
            innerHTML:"Clique aqui para instalar",
            events:[
                {
                    target:"element",
                    type:"click",
		    args:{
			element:true
		    },
                    function:async (args) => {
			async function a(args){	
				const navig = navigator.userAgent;
				if(pwa != undefined){
				    pwa.prompt()
				    await pwa.userChoice
				}
				else if( /Safari/i.test(navig) && !/Chrome|CriOS|Edg|EdgiOS|FxiOS|OPR|Opera|Brave/i.test(navig) ) await pwaWindow("Você está em um Safari. Clique aqui e tal")
				else if(/Firefox\//i.test(navig)) await pwaWindow("Você está em um Firefox. Clique aqui e tal")
				else await pwaWindow("Dispositivo não compatível")
			}
			await a(args)
		    }
                },
		{
                    target:"window",
                    type:"beforeinstallprompt",
		    args:{
			e:true
		    },
                    function:async (e) => {
			e.preventDefault()
			window.pwa = e
		    }
                },
		{
		    target:"window",
		    type:"load",
                    function:async () => {
			if( !(window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true)){
			    document.getElementById("pwa").style.display = "flex"
		            document.getElementById("pwa").style.opacity = 1
		        }
                    }
		}
            ]
        }
    )
}
