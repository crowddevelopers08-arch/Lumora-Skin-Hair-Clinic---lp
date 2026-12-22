import O from "./config";

export default function OfferFooter() {
  return (
    <footer className="bg-[#070708] text-[#a9acb4] py-8 px-6 text-[13px] leading-[1.7] text-center">
      <p className="m-0 mx-auto max-w-[820px]">{O.footer.legal}</p>
      <p className="mt-2.5 mb-0">
        {O.footer.links.map(([label, href], i) => (
          <span key={href}>
            {i > 0 && " · "}
            <a href={href} className="text-[#f6d77a] underline hover:text-[#e8b93c]">{label}</a>
          </span>
        ))}
      </p>
    </footer>
  );
}
