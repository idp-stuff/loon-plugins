let body = $response.body;
try {
  let obj = JSON.parse(body);
  if (obj.data) {
    if (Array.isArray(obj.data)) obj.data = [];
    else { obj.data.list = []; obj.data.max_time = 0; obj.data.min_interval = 31536000; obj.data.pull_interval = 31536000; }
  }
  $done({body: JSON.stringify(obj)});
} catch (e) { $done({}); }
