import { bindPage } from "@/lib/bind-page";

const bound = bindPage("businessSite", "ro");

export const generateMetadata = bound.generateMetadata;
export default bound.Page;
