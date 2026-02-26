export default function YouTubePlayer({ videoId }) {
  return (
    <div className="w-full max-w-full rounded-2xl overflow-hidden shadow-lg aspect-video">
      <iframe
        className="w-full h-full"
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}