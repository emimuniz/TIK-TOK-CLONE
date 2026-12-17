import React, {useState, useEffect} from 'react';
import Video from './components/Video/Video';
import db from './firebase';
import './App.css';

const sampleVideos = [
  {
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    channel: 'emimuniz',
    description: 'Vídeo de exemplo para a demo voltar a aparecer',
    song: 'Som original',
    likes: 128,
    messages: 12,
    shares: 5,
  },
  {
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    channel: 'emimuniz',
    description: 'Role para ver o próximo vídeo',
    song: 'Som original',
    likes: 256,
    messages: 24,
    shares: 9,
  },
  {
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    channel: 'emimuniz',
    description: 'Demo do clone feita em React',
    song: 'Som original',
    likes: 512,
    messages: 48,
    shares: 17,
  },
  {
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    channel: 'emimuniz',
    description: 'Curtidas e comentários de exemplo',
    song: 'Som original',
    likes: 1024,
    messages: 96,
    shares: 33,
  },
];

function App() {
  const [videos, setVideos] = useState(sampleVideos);

  useEffect(() => {
    const unsubscribe = db.collection("videos").onSnapshot(
      (snapshot) => {
        const docs = snapshot.docs.map((doc) => doc.data());
        if (docs.length > 0) {
          setVideos(docs);
        }
      },
      () => setVideos(sampleVideos)
    );
    return unsubscribe;
  }, []);

  return (
    <div className="App">
      <div className="app__videos">
      {videos.map(
          ({ url, channel, description, song, likes, messages, shares }) => (
            <Video
              key={url}
              url={url}
              channel={channel}
              song={song}
              likes={likes}
              messages={messages}
              description={description}
              shares={shares}
            />
          )
        )}
      </div>
    </div>
  );
}

export default App;
