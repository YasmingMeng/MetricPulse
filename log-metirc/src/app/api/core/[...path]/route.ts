// 配置了后端时，next.config.ts 的 rewrite 会优先于此动态路由匹配。
function unavailable() {
  return Response.json(
    { detail: "分析服务暂不可用，请联系管理员配置后端服务地址。" },
    { status: 503 },
  );
}

export { unavailable as GET, unavailable as POST };
