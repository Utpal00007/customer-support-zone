import { Calendar } from "lucide-react";

const CustomerTicketsCard = ({ item, onSelect }) => {
  return (
    <div onClick={() => onSelect(item)} className="cursor-pointer">
      <div className=" shadow-md p-4 rounded-md border border-gray-100  ">
        <div className="flex flex-col my-2  sm:flex-row sm:justify-between sm:items-center space-y-4">
          <h2 className="text-xl text-[#001931] font-medium">{item.title}</h2>
          <span
            className={`flex w-fit shrink-0 items-center gap-2 rounded-xl px-4 py-1  whitespace-nowrap ${item.status === "Open" ? " bg-[#B9F8CF]" : "bg-[#F8F3B9]"}`}
          >
            {" "}
            <span
              className={`h-4 w-4 shrink-0 rounded-full ${item.status === "Open" ? " bg-[#02A53B]" : "bg-[#FEBB0C]"}`}
            ></span>{" "}
            {item.status}{" "}
          </span>
        </div>
        <p className="text-base text-[#627382]">{item.description}</p>
        <div className="flex justify-between items-center mt-4">
          <div className="flex gap-4 justify-start items-center">
            <h2 className="text-sm text-[#627382]">#{item.id}</h2>

            <span
              className={`text-sm ${item.priority === "High" ? "text-[#F83044]" : item.priority === "Medium" ? "text-[#FEBB0C]" : "text-[#02A53B]"}`}
            >
              {item.priority}
            </span>
          </div>
          <div className="flex gap-4 justify-start items-center">
            <h2 className="text-sm text-[#627382]">{item.name}</h2>
            <span className="text-sm text-[#627382] flex items-center gap-2">
              <h2 className="text-sm text-[#627382] mr-2">{item.customer}</h2>{" "}
              <Calendar /> <span>{item.createdAt}</span>
            </span>
          </div>
        </div>
      </div>
      {/* <div className="shadow-md p-4 rounded-md border-1 border-gray-100">
          <div className="flex justify-between items-center space-y-4">
            <h2 className="text-xl text-[#001931] font-medium">
              Unable to Download Invoice
            </h2>
            <span className="flex items-center gap-2 rounded-xl bg-[#F8F3B9] px-4 py-1 whitespace-nowrap">
              <span className="h-4 w-4 rounded-full bg-[#FEBB0C]"></span>
              In-Progress
            </span>
          </div>
          <p className="text-base text-[#627382]">
            Customer is unable to log in to their account. They've tried
            resetting their password multiple times but still...
          </p>
          <div className="flex justify-between items-center mt-4">
            <div className="flex gap-4 justify-start items-center">
              <h2 className="text-base text-[#627382]">#12345</h2>
              <span className="text-sm text-[#FEBB0C]">Medium PRIORITY</span>
            </div>
            <div className="flex gap-4 justify-start items-center">
              <h2 className="text-base text-[#627382]">John Smith</h2>
              <span className="text-sm text-[#627382] flex items-center gap-2">
                {" "}
                <Calendar /> <span>1/15/2024</span>
              </span>
            </div>
          </div>
        </div> */}
    </div>
  );
};

export default CustomerTicketsCard;
