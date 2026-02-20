export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-indigo-600 rounded-full blur-3xl opacity-20 top-[-100px] left-[-100px]" />
      <div className="absolute w-[500px] h-[500px] bg-purple-600 rounded-full blur-3xl opacity-20 bottom-[-100px] right-[-100px]" />
    </div>
  );
}