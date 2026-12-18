export default function main(){
    return(
        {
            element:"div",
            style:`
                {

                    display:flex;
                    flex-direction:column;
                    align-items:center;
                    width:90%;
                    text-align:center;
                    padding:7.5% 0px;

                    background:red;
                }
                :responsive{
                    width:95%;
                    padding:20% 0px;
                }`,
            innerHTML:"OUTDOOR"
        }
    )
}