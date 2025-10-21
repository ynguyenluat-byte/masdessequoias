import { AzureFunction, Context, HttpRequest } from "@azure/functions";
import { getAccommodations } from "../../services/db";

const httpTrigger: AzureFunction = async (context: Context, req: HttpRequest): Promise<void> => {
    try {
        const accommodations = await getAccommodations();
        context.res = {
            status: 200,
            body: accommodations
        };
    } catch (error) {
        context.res = {
            status: 500,
            body: { message: "Error retrieving accommodations", error: error.message }
        };
    }
};

export default httpTrigger;