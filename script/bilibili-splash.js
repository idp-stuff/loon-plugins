let body = $response.body;
try {
  let obj = JSON.parse(body);
  if ($request.url.includes('/splash/list') && obj.data) {
    obj.data.list = [];
    obj.data.max_time = 0;
    obj.data.min_interval = 31536000;
    obj.data.pull_interval = 31536000;
  } else if (obj.data && Array.isArray(obj.data.list)) {
    obj.data.list = [];
  }
  $done({body: JSON.stringify(obj)});
} catch (e) { $done({}); }
