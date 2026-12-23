import concurrent.futures
import datetime
import json
import pathlib
import subprocess

HOSTS = ["kytv.xyz","cdn-ky.com","name-port.to","limited-names.com"]


def check(host):
    response = subprocess.run(
        ["curl", "--noproxy", "*", "--silent", "--show-error",
         "--output", "/dev/null", "--connect-timeout", "5", "--max-time", "10",
         "--write-out", "%{http_code}", f"http://{host}:80/"],
        capture_output=True, text=True,
    )
    if response.returncode == 0 and response.stdout.isdigit():
        code = int(response.stdout)
        return host, {
            "state": "online" if code < 500 else "offline",
            "detail": f"HTTP {code}",
        }
    reason = {6: "DNS lookup failed", 7: "Connection failed", 28: "Timed out"}
    return host, {"state": "offline", "detail": reason.get(response.returncode, "No HTTP response")}


with concurrent.futures.ThreadPoolExecutor(max_workers=len(HOSTS)) as pool:
    results = dict(pool.map(check, HOSTS))
snapshot = {"checkedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(), "results": results}
pathlib.Path("status/results.json").write_text(json.dumps(snapshot, indent=2) + "\n")
