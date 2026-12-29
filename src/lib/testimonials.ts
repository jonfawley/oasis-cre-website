export type Testimonial = {
  id: string;
  quote: string;
  attribution: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "matt-a-plus-pensacola",
    quote:
      "Jon Fawley and Oasis Investment Sales exceeded every expectation I had. I'll admit, I was initially skeptical. Jon's firm was new and hadn't yet closed a deal. But from start to finish, the experience was nothing short of exceptional. I had heard plenty of promises from other brokers and buyers over the years, but Jon and his team were the first to truly deliver. If you're considering selling your self-storage facility and want top-tier execution and service, Jon is your guy. I can't recommend him highly enough.",
    attribution: "Matt, A+ Mini-Storage (Pensacola, FL)",
  },
  {
    id: "jim-brownsburg-east",
    quote:
      "We were skeptical that Jonathan's estimate of the price we could obtain was realistic. However, he was able to produce offers at that level. The buyer was serious and proceeded to close quickly and without any significant issues. Jonathan's experience and contacts in the storage business resulted in a successful sale.",
    attribution: "Jim, Brownsburg East Self Storage (Brownsburg, IN)",
  },
  {
    id: "doug-bloomington-affordable",
    quote:
      "I absolutely want to recommend Jon. He worked through the due diligence and was able to hold the price during this period. Knowledgeable, well connected, patient, attentive, and a great negotiator. It was a complicated deal that he guided us through. Great experience. I would do another deal with him and will go to him first.",
    attribution: "Doug, Bloomington Affordable Self Storage (Bloomington, IN)",
  },
  {
    id: "flora-we-stor-middleburg",
    quote: "Jon went above and beyond to see the transaction through to completion.",
    attribution: "Flora, We Stor Self Storage (Middleburg, FL)",
  },
];
