const shapes = {
  search: ["M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0", "m20 20-3.5-3.5", "M8 11h6M11 8v6"],
  chart: ["M3 3v18h18", "m7 15 4-4 3 3 5-6"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z", "m9 12 2 2 4-4"],
  bolt: ["M13 2 4 14h7l-1 8 9-12h-7l1-8Z"],
  people: ["M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0", "M2.5 20a6.5 6.5 0 0 1 13 0", "M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"],
  pen: ["M4 20h4L19 9l-4-4L4 16v4Z", "m13 7 4 4"],
  copies: ["M9 9h11v11H9Z", "M15 9V4H4v11h5"],
  answer: ["M4 4h16v12H9l-5 4V4Z", "M8 8.5h8M8 12h5"],
  box: ["m12 2 9 5v10l-9 5-9-5V7l9-5Z", "m3 7 9 5 9-5M12 12v10"],
  megaphone: ["M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1Z", "M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"],
  phone: [
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  ],
  bag: ["M5 8h14l1 13H4L5 8Z", "M8.5 10V7a3.5 3.5 0 0 1 7 0v3"],
};

export type IconName = keyof typeof shapes;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {shapes[name].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
