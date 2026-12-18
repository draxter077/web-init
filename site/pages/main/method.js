export default function main(){
    return(
        {
            id:"method",
            element:"div",
            style:`
                {
                    display:flex;
                    flex-direction:column;
                    align-items:center;
                    width:90%;
                    margin:5% 0px 0px 0px;
                    border-radius:5px;
                    padding:20px 25px;
                    background:red;
                    box-shadow:0px 0px 3px 0px red;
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
                        let e = document.getElementById('method')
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
                        }
                        :responsive{
                            text-align:center;
                        }`,
                    innerHTML:"Título Metodologia"
                },
                {
                    element:"div",
                    style:`
                        {
                            display:flex;
                            flex-direction:column;
                            align-items:center;
                            margin:20px 0px 0px 0px;
                            width:100%;
                        }`,
                    children:[
                        ...[
                            {img:"",title:"Diferencial",description:"Descrição"},
                            {img:"",title:"Diferencial",description:"Descrição"},
                            {img:"",title:"Diferencial",description:"Descrição"},
                            {img:"",title:"Diferencial",description:"Descrição"},
                            {img:"",title:"Diferencial",description:"Descrição"}
                        ].map((i) => (
                            {
                                element:"div",
                                style:`
                                    {
                                        display:flex;
                                        flex-direction:column;
                                        align-items:flex-start;
                                        border-top:1px solid white;
                                        padding:10px 15px;
                                        width:75%;
                                    }
                                    :responsive{
                                        width:100%;
                                    }`,
                                children:[
                                    {
                                        element:"div",
                                        style:`
                                            {
                                                display:flex;
                                                flex-direction:row;
                                                align-items:center;
                                            }`,
                                        children:[
                                            {
                                                element:"img",
                                                style:`
                                                    {
                                                        height:26px;
                                                        margin:0px 10px 0px 0px;
                                                        filter:invert(1);
                                                    }`,
                                                src:i.img,
                                                alt:"Ícone animado"
                                            },
                                            {
                                                element:"div",
                                                style:`
                                                    {
                                                        font-size:18px;
                                                        color:var(--colorWhite);
                                                        font-weight:900;
                                                    }`,
                                                innerHTML:i.title
                                            }
                                        ]
                                    },
                                    {
                                        element:"div",
                                        style:`
                                            {
                                                font-size:14px;
                                                color:var(--colorBlue);
                                                padding:0px 0px 0px 5%;
                                            }
                                            :responsive{
                                                padding:0px 0px 0px 10%;
                                            }`,
                                        innerHTML:i.description
                                    }
                                ]
                            }
                        ))
                    ]
                }
            ]
            
        }
    )
}