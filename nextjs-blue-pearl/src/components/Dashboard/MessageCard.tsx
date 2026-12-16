type MessageCardProps = {
  message: string;
};

export default function MessageCard({ message }: MessageCardProps) {
  return (
    <div className="bg-white shadow p-6 rounded-lg w-full mx-auto my-6 text-center">
      <p className="text-gray-700">{message}</p>
    </div>
  );
}
