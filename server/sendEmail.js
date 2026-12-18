import nodemailer from "nodemailer"

export default async function main(toAdress, subject, title, text){
    const transporter = nodemailer.createTransport({
        host:'smtp.purelymail.com',
        port:465,
        secure:true,
        auth:{
            user:'',
            pass:''
        }
    });

    await transporter.sendMail(
        {
            from:'"" <>',
            to:toAdress,
            subject:subject,
            html:`<!DOCTYPE html>
                <html lang="pt-br">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1">
                        <title>${subject}</title>
                        <style>
                            body{
                                box-sizing:border-box;
                                font-family:Verdana, Geneva, sans-serif;
                                width:100%;
                            }
                            table,tr,td{
                                text-align:left;
                                margin:none;
                                outline:none;
                                border-spacing:0;
                            }
                        </style>
                    </head>
                    <body>
                        <div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;mso-hide:all;">
                            ${title}
                        </div>
                        <div style="display:none;max-height:0px;overflow:hidden;mso-hide:all;">
                            &zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;
                        </div>

                        <table width="100%" align="center">
                            <tr style="background-color:rgb(0,0,0)">
                                <td style="padding:40px 0px">
                                    <img style="height:120px" src=""/>
                                </td>
                            </tr>

                            <tr style="background-color:rgb(0,0,0)">
                                <td style="padding:10px; border-top:3px solid rgb(255,255,255); border-bottom:3px solid rgb(255,255,255)">
                                    <span style="font-size:32px;color:rgb(255,255,255)">${title}</span>
                                </td>
                            </tr>

                            <tr style="background-color:rgb(255,255,255);">
                                <td style="padding:20px;border:2px solid rgb(0,0,0);">
                                    <span style="font-size:22px;color:rgb(0,0,0);">${text}</span>
                                </td>
                            </tr>

                            <tr style="background-color:rgb(0,0,0)">
                                <td style="padding:20px;">
                                    <a href="">
                                        <img style="height:28px" src=""/>
                                    </a>
                                    <a href="" class="link">
                                        <img style="height:28px;margin:0px 0px 0px 20px" src=""/>
                                    </a>
                                    <a href="" class="link">
                                        <img style="height:28px;margin:0px 0px 0px 20px" src=""/>
                                    </a>
                                </td>
                            </tr>
                        </table>
                    </body>
                </html>`
        }
    );
}