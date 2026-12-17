export const load = () => import("./shared.js").then((shared) => shared.list)
export const draw = () => import("./user.js")
