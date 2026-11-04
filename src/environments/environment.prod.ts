export const environment = {
  production: true,
  apiBase: '/api/v1',
  // Leave empty so image src stays a same-origin path (/uploads/...).
  // admin.spjin.org nginx already proxies /uploads to the API. Prefixing
  // https://api.spjin.org breaks previews because that certificate is expired.
  mediaBase: '',
};
