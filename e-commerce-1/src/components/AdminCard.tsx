interface Props {
  title: string;
  value: string;
}

export default function AdminCard({ title, value }: Props) {
  return (
    <div className="bg-gray-900 rounded-2xl p-6 shadow-lg hover:scale-105 transition">
      <h3 className="text-gray-400 text-lg">{title}</h3>
      <p className="text-3xl font-bold text-indigo-500 mt-2">
        {value}
      </p>
    </div>
  );
}