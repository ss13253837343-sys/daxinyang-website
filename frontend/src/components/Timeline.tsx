import { HistoryItem } from "../data/mockData";

interface TimelineProps {
  items: HistoryItem[];
}

const Timeline = ({ items }: TimelineProps) => {
  return (
    <div className="relative">
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-primaryLight h-full hidden md:block" />

      <div className="space-y-12">
        {items.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center ${
              index % 2 === 0 ? 'md:flex-row-reverse' : ''
            }`}
          >
            <div className="w-full md:w-1/2 px-4 mb-6 md:mb-0">
              <div
                className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow ${
                  index % 2 === 0 ? 'md:text-right' : ''
                }`}
              >
                <span className="inline-block bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>

            <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-primary border-4 border-white shadow-lg z-10">
              <div className="w-3 h-3 bg-accent rounded-full" />
            </div>

            <div className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-primary border-4 border-white shadow-lg z-10 mb-6">
              <div className="w-2 h-2 bg-accent rounded-full" />
            </div>

            <div className="w-full md:w-1/2 px-4 hidden md:block" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
