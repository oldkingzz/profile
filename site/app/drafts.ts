// 还没上线的栏目入口只在本机 dev 和预览构建里出现，正式构建里没有。
export const showDrafts = process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";
