const orbs = [
  { size: "w-72 h-72", color: "bg-glow-pink/20", position: "top-20 -left-20", delay: "0s" },
  { size: "w-96 h-96", color: "bg-glow-purple/15", position: "top-40 right-[-10%]", delay: "2s" },
  { size: "w-64 h-64", color: "bg-glow-lavender/10", position: "bottom-20 left-[20%]", delay: "4s" },
  { size: "w-80 h-80", color: "bg-glow-pink/10", position: "bottom-[-10%] right-[15%]", delay: "6s" },
];

const FloatingOrbs = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, i) => (
        <div
          key={i}
          className={`absolute ${orb.size} ${orb.color} ${orb.position} rounded-full blur-3xl animate-orb-drift`}
          style={{ animationDelay: orb.delay }}
        />
      ))}
    </div>
  );
};

export default FloatingOrbs;
