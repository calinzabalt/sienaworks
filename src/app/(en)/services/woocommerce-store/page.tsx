import { bindPage } from "@/lib/bind-page";

const bound = bindPage("store", "en");

export const generateMetadata = bound.generateMetadata;
export default bound.Page;
