export default function main(){
    return(
        {
            element:"div",
            style:`
                {
                    position:sticky;
                    top:0%;
                    z-index:5;
                    
                    display:flex;
                    flex-direction:row;
                    align-items:center;
                    justify-content:space-around;
                    width:100%;
                    padding:10px 15px;
                    background:green;
                    box-shadow:0px 0px 3px 0px green;
                }
                :responsive{
                    flex-direction:column;
                    padding:10px 15px 15px;
                }`,
            children:[
                {
                    element:"img",
                    style:`
                        {
                            height:50px;
                            border:2px solid var(--colorWhite);
                        }
                        :responsive{
                            height:75px;
                            margin:2.5% 0px;
                        }`,
                    src:"/assets/",
                    alt:"Logotipo da NomeEmpresa"
                },
                {
                    element:"div",
                    style:`
                        {
                            display:flex;
                            flex-direction:row;
                            align-items:center;
                            justify-content:flex-end;
                            width:50%;
                        }
                        :responsive{
                            justify-content:center;
                            width:100%;
                            margin:10px 0px 0px 0px;
                        }`,
                    children:[
                        ...[
                            {title:'Sobre',href:'who'},
                            {title:'Soluções',href:'services'},
                            {title:'FAQ',href:'faq'}
                        ].map((l) => (
                            {
                                element:"div",
                                style:`
                                    {
                                        position:relative;
                                        font-size:18px;
                                        font-weight:900;
                                        padding:2px 7px 2px;
                                        margin:0px 0px 0px 10px;
                                        color:var(--colorWhite);
                                        cursor:pointer;
                                    }
                                    :responsive{
                                        margin:0px 5px;
                                        padding:1px 7px 1px;
                                    }
                                    ::after{
                                        position:absolute;
                                        bottom:0%;
                                        left:0%;
                                        z-index:-1;
                                        content:"";
                                        width:2px;
                                        height:100%;
                                        background:var(--colorWhite);
                                        transition:width 0.25s;
                                    }
                                    :hover::after{
                                        width:100%;
                                        background:var(--colorBlack);
                                    }`,
                                innerHTML:l.title,
                                events:[
                                    {
                                        target:"element",
                                        element:"click",
                                        function:() => document.getElementById(l.href).scrollIntoView()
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