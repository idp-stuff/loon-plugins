let body = $response.body;
try {
  let obj = JSON.parse(body);
  if (obj.data && Array.isArray(obj.data.list)) obj.data.list = [];
  $done({body: JSON.stringify(obj)});
} catch (e) { $done({}); }
