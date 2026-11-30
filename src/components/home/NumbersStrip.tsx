import { numbersContent } from '../../data/content.ts';
import { CountUp, Reveal } from '../ui';

export function NumbersStrip() {
  return (
    <section
      aria-label="AgroStack key metrics"
      className="border-y border-card-border/70 bg-alt"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
            {numbersContent.map((item, index) => (
              <div
                key={item.label}
                className={`flex flex-col items-center text-center md:px-4 ${
                  index < numbersContent.length - 1
                    ? 'md:border-r md:border-card-border'
                    : ''
                }`}
              >
                <CountUp
                  end={item.value}
                  className="font-heading text-3xl font-bold text-primary sm:text-4xl"
                />
                <p className="mt-2 max-w-[14rem] text-sm leading-snug text-body sm:text-base">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default NumbersStrip;
