import { Button } from "@/components/ui/button";

export default function PricingCard({
  title,

  price,

  features,

  onClick,
  disabled= false
}) {
  return (
    <div className="rounded-2xl border p-8 shadow">
      <h2 className="text-2xl font-bold">{title}</h2>

      <h1 className="text-5xl font-bold mt-3">₹{price}</h1>

      <ul className="mt-6 space-y-2">
        {features.map((feature) => (
          <li key={feature}>✓ {feature}</li>
        ))}
      </ul>

      <Button className="w-full mt-8" disabled={disabled} onClick={onClick}>
        {disabled ? "Already Subscribed" : "Upgrade Now"}
      </Button>
    </div>
  );
}
