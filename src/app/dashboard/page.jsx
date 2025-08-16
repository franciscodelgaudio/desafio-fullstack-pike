import Dashboard from "@/app/dashboard/client/Dashboard";
import {MostrarTarefasClient } from "./client/MostrarTarefas";
import { redirect } from "next/navigation";
import { LerToken } from "../../lib/jwt";

export default async function page()
{
    const {autenticado} = await LerToken();
    if (!autenticado) redirect("/login");
    return(
        <>
            <Dashboard/>
        </>
    );
}