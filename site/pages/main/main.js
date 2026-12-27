import head from "./head.js"
import outdoor from "./outdoor.js"
import installPWA from "./installPWA.js"
import who from "./who.js"
import services from "./services.js"
import method from "./method.js"
import faq from "./faq.js"
import foot from "../common/foot.js"
import ph from "../common/ph.js"

export default function main(){
    const SD = { // Padrão em todo main de página
        "@context":"https://schema.org",
        "@element":"Organization",
        "name":"",
        "alternateName":"",
        "url":"",
        "logo":"",
        "taxID":"",
        "image":"",
        "email":"",
        "telephone":"",
        "slogan":"",
        "description":"",
        "areaServed":"BR",
        "address":{
            "@element":"PostalAddress",
            "streetAddress":"",
            "addressLocality":"",
            "addressRegion":"",
            "addressCountry":"BR",
            "postalCode":""
        },
        "sameAs":[
            "",
            window.instagramUrl,
            window.whatsappUrl
        ]
    }
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(SD)
    document.head.appendChild(script)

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
                head(),
                outdoor(),
                installPWA(),
                who(),
                services(),
                method(),
                faq(),
                foot(),
                ph()
            ]
        }
    )
}
