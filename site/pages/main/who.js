export default function main(){
    return(
        {
            id:"who",
            element:"div",
            style:`
                {
                    display:flex;
                    flex-direction:column;
                    align-items:center;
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
                            justify-content:space-around;
                            width:90%;
                        }
                        :responsive{
                            flex-direction:column;
                            width:95%;
                        }`,
                    children:[
                        {
                            element:"div",
                            style:`
                                {
                                    display:flex;
                                    flex-direction:column;
                                    align-items:flex-start;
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
                                            font-size:26px;
                                            color:white;
                                        }
                                        :responsive{
                                            text-align:center;
                                        }`,
                                    innerHTML:"Algum título"
                                },
                                {
                                    element:"div",
                                    style:`
                                        {
                                            font-size:16px;
                                            margin:10px 0px 0px 0px;
                                            text-align:justify;
                                            color:white;
                                        }`,
                                    innerHTML:"Descrição geral da empresa"
                                }
                            ]
                        },
                        {
                            element:"img",
                            style:`
                                {
                                    width:10%;
                                    box-shadow:0px 0px 3px 0px var(--colorWhite);
                                    border:5px solid var(--colorWhite);
                                }
                                :responsive{
                                    display:none;
                                }`,
                            src:"/assets/",
                            alt:"Logotipo da NomeEmpresa"
                        }
                    ]
                },
                {
                    element:"div",
                    style:`
                        {
                            display:flex;
                            flex-direction:row;
                            align-items:flex-start;
                            justify-content:space-around;
                            width:100%;
                            background:red;
                            box-shadow:0px 0px 2px 0px red;
                            padding:2.5% 0px;
                            margin:3% 0px 0px 0px;
                        }
                        :responsive{
                            margin:5% 0px 0px 0px;
                            flex-wrap:wrap;
                        }`,
                    innerHTML:"DATA [carrossel, números...]"
                }
            ]
        }
    )
}