import os

src = '/Users/challaudaykumar/.gemini/antigravity-ide/brain/88d9c0a3-a935-4155-9999-8beac1e04399/media__1785331264833.jpg'
dest = '/Users/challaudaykumar/Desktop/Portfolio/public/profile.jpg'

with open(src, 'rb') as f_src:
    data = f_src.read()

with open(dest, 'wb') as f_dest:
    f_dest.write(data)

print(f"Copied {len(data)} bytes successfully!")
