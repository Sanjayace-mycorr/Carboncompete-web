/* eslint-disable react/prop-types */

export const BlogCard = ({ card, toggleDrawer, isDrawerOpen }) => {
    return (
      <div
        className={`relative overflow-hidden transition-shadow duration-300 bg-[#F1F1F1] rounded-2xl shadow-lg border py-[25px] space-y-[27px] cursor-pointer flex flex-col md:flex-col`}
        onClick={toggleDrawer}
      >
        <div
          className={`space-y-[9px] px-[24px] md:px-[24px] md:w-full ${isDrawerOpen ? 'opacity-5' : 'opacity-100'}`}
        >
          <div
            style={{ color: card.textColor }}
            className="h-[84px] text-lg font-[600] flex"
          >
            <h3 className="">{card.title}</h3>
          </div>
          <div className="flex flex-col sm:flex-row sm:gap-10">
            <div className="flex flex-col">
              <p className="mb-2 text-gray-700 line-clamp-4 font-medium">
                {card.desc}
              </p>
              <button
                className="text-primary underline font-semibold pt-5"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleDrawer();
                }}
                style={{textAlign: 'start'}}
              >
                Read More..
              </button>
            </div>
            <img
              src={card.image}
              className="object-cover w-full h-[300px] sm:h-[200px] sm:w-[300px]"
              alt={card.title}
            />
          </div>
        </div>
        <div
          className={
            isDrawerOpen
              ? `absolute w-full bg-black/40 bottom-0 rounded-t-[24px] p-[24px] z-5 text-white`
              : `hidden`
          }
        >
          {card.desc}
        </div>
      </div>
    );
  };
  