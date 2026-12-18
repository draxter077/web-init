export default function main(){
    return(
        {
            id:"services",
            element:"div",
            style:`
                {
                    display:flex;
                    flex-direction:column;
                    align-items:center;
                    width:90%;
                    margin:5% 0px 0px 0px;
                    opacity:0;
                    transform:translateY(50%);
                    transition:all 0.5s;
                }
                :responsive{
                    width:95%;
                    margin:20% 0px 0px 0px;
                }`,
            events:[
                {
                    target:"window",
                    type:"scroll",
                    function:() => {function a(){
                        let e = document.getElementById('services')
                        if(window.scrollY > e.offsetTop - window.innerHeight*0.7){
                            window.removeEventListener("scroll",a)
                            e.style.opacity = 1
                            e.style.transform = "translateY(0%)"
                        }
                    };a()}
                }
            ],
            children:[
                {
                    element:"div",
                    style:`
                        {
                            font-size:24px;
                            color:white;
                            text-align:right;
                            width:100%;
                        }
                        :responsive{
                            text-align:center;
                        }`,
                    innerHTML:"Título para Serviços"
                },
                {
                    element:"div",
                    style:`
                        {
                            display:flex;
                            flex-direction:row;
                            align-items:flex-start;
                            width:100%;
                            justify-content:space-around;
                            margin:2.5% 0px 0px 0px;

                            background:red;
                            height:50svh;
                        }
                        :responsive{
                            flex-direction:column;
                            align-items:center;
                        }`,
                    innerHTML:"Ofertas"
                },
                {
                    element:"a",
                    style:`
                        {
                            display:flex;
                            flex-direction:row;
                            align-items:center;
                            justify-content:center;
                            background:var(--colorGreenWhatsApp);
                            border-radius:50px;
                            margin:5% 0px 0px 0px;
                            padding:15px 10%;
                            transition:all 0.5s;
                        }
                        :hover{
                            transform:translateX(5%);
                        }
                        :responsive{
                            width:80%;
                        }`,
                    href:whatsappUrl,
                    target:"_blank",
                    children:[
                        {
                            element:"img",
                            style:`
                                {
                                    height:28px;
                                    margin:0px 20px 0px 0px;
                                }`,
                            src:"/assets/whatsapp.png",
                            alt:"Logotipo do WhatsApp"
                        },
                        {
                            element:"div",
                            style:`
                                {
                                    font-size:20px;
                                    color:var(--colorBlack);
                                }`,
                            innerHTML:"Fale com a NomeEmpresa"
                        }
                    ]
                }
            ]
        }
    )
}