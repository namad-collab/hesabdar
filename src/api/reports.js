import { ok,error } from "../utils.js";
import { WORKSPACE_ID } from "../config.js";
import * as reports from "../services/reportService.js";

export async function getReports(request,env){

    const url=new URL(request.url);

    const type=url.searchParams.get("type");

    switch(type){

        case "transactions":

            return ok(
                await reports.transactions(
                    env,
                    WORKSPACE_ID
                )
            );

        default:

            return error("گزارش نامعتبر است.");

    }

}