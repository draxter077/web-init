import warning from "./warning.js"
import foot from "../common/foot.js"
import ph from "../common/ph.js"

export default function main(){
    return(
        {
            element:"div",
            style:`
                {
                    display:flex;
                    flex-direction:column;
                    align-items:center;
                    width:100%;
                    height:fit-content;
                }`,
            children:[
		warning(),
                foot(),
                ph()
            ]
        }
    )
}
