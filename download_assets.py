import urllib.request
import urllib.error
import ssl

# Ignore SSL certificate errors
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

assets = [
    {
        "url": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Logo_CA_Le_Grand_Narbonne.png",
        "path": "assets/logo_grand_narbonne.png"
    },
    {
        "url": "https://www.btpcfa-occitanie.com/sites/default/files/logo.png",
        "path": "assets/logo_btp_cfa.png"
    },
    {
        "url": "https://cdn.pixabay.com/photo/2016/09/22/16/36/wreath-1687899_1280.png",
        "path": "assets/wreath.png"
    }
]

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
}

for asset in assets:
    try:
        print(f"Downloading {asset['url']}...")
        req = urllib.request.Request(asset['url'], headers=headers)
        with urllib.request.urlopen(req, context=ctx) as response, open(asset['path'], 'wb') as out_file:
            data = response.read()
            out_file.write(data)
        print(f"Successfully saved to {asset['path']}")
    except urllib.error.HTTPError as e:
        print(f"HTTP Error for {asset['url']}: {e.code} {e.reason}")
    except Exception as e:
        print(f"Failed to download {asset['url']}: {e}")
