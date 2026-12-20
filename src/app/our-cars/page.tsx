import type { Metadata } from "next";
import { cars } from "@/data/cars";
export const metadata: Metadata = { title: "Our Cars", description: "Explore car categories available for Maharashtra taxi and outstation travel enquiries." };
export default function CarsPage() {
  return <section className="page-hero container"><span className="eyebrow">OUR FLEET</span><h1>Find a car for your journey</h1><p>Choose a vehicle category that works for your group and travel needs. Confirm actual model and availability with our team.</p><div className="feature-grid page-cars">{cars.map((car, i) => <article className="feature-card" key={car.id}><div className="feature-number">0{i+1}</div><div className="feature-car">🚘</div><h3>{car.name}</h3><p>{car.models}</p><small>{car.seats}</small><p>{car.description}</p></article>)}</div></section>;
}
