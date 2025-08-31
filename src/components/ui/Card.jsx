export function Card({ children }) {
  return (
    <div className="w-60 text-center items-center justify-start flex flex-col bg-white rounded-lg p-6 shadow hover:shadow-lg hover:shadow-green-500 transition-all cursor-pointer">
      {children}
    </div>
  );
}

// header card
export function HeaderCard({ children }) {
  return <div className="mb-5">{children}</div>;
}

// content card
export function ContentCard({ children }) {
  return <div className="text-2xl font-bold mb-7">{children}</div>;
}

// footer card
export function FooterCard() {
  return (
    <div>
      <p>
        Our membership management software provides full automation of
        membership renewals and payments
      </p>
    </div>
  );
}
