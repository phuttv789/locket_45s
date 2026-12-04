let body = $response.body;

if (body) {
  try {
    let obj = JSON.parse(body);

    if (!obj.entries) {
      obj.entries = {};
    }

    // 1. Thiết lập giới hạn quay video 45 giây
    obj.entries["max_video_duration_seconds"] = "45";
    obj.entries["video_recording_max_duration"] = "45";
    obj.entries["locket_gold_video_duration_seconds"] = "45";

    // 2. Bật cờ tính năng Photobooth (PTB)
    obj.entries["photobooth_enabled"] = "true";
    obj.entries["is_photobooth_enabled"] = "true";
    obj.entries["camera_photobooth_enabled"] = "true";
    obj.entries["photobooth_roll_enabled"] = "true";

    // 3. Bật cờ tính năng AI & hỗ trợ Gold
    obj.entries["ai_filter_enabled"] = "true";
    obj.entries["locket_ai_enabled"] = "true";
    obj.entries["camera_roll_enabled"] = "true";
    obj.entries["locket_gold_enabled"] = "true";

    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
} else {
  $done({});
}
