import os
from pytube import YouTube

videos = {
    'ZoQo3UY2FyU': 'https://youtube.com/watch?v=ZoQo3UY2FyU',
    '94cTW9xVGJ8': 'https://youtube.com/watch?v=94cTW9xVGJ8'
}

if not os.path.exists('videos'):
    os.makedirs('videos')

for vid, url in videos.items():
    print(f'Downloading {vid}...')
    try:
        yt = YouTube(url)
        stream = yt.streams.filter(progressive=True, file_extension='mp4').first()
        stream.download(output_path='videos', filename=f'{vid}.mp4')
        print(f'Success: {vid}')
    except Exception as e:
        print(f'Error downloading {vid}: {e}')
