import Projeto from "./client/projeto";
import {LerToken} from "../../lib/jwt"
import { redirect } from "next/navigation";

export default async function page()
{
    const {autenticado} = await LerToken();
    if (!autenticado) redirect("/login");

    return(
        <Projeto/>
    );
}