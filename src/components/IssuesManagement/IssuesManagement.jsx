import StatisticsCard from "../StatisticsCard/StatisticsCard";
import { use } from "react";
import CustomerTicketsCard from "../CustomerTicketsCard/CustomerTicketsCard";
import Container from "../Container/Container";
import { useState } from "react";
import { toast } from "react-toastify";

const IssuesManagement = ({ fetchPromise }) => {
  //  Get initial JSON  data
  const initialData = use(fetchPromise);

  // All available tickets
  const [tickets, setTickets] = useState(initialData);

  // Selected tickets
  const [taskStatusTickets, setTaskStatus] = useState([]);

  // Completed tickets
  const [resolvedTickets, setResolvedTickets] = useState([]);

  // Select a ticket to add to Task Status
  const handleSelectTicket = (selectedTicket) => {
    // Prevent duplicates section
    const alreadySelected = taskStatusTickets.some(
      (task) => task.id === selectedTicket.id,
    );

    if (alreadySelected) {
      toast.warning("Ticket is already in Task Status!");
      return;
    }

    const alreadyResolved = resolvedTickets.some(
      (ticket) => ticket.id === selectedTicket.id,
    );

    if (alreadyResolved) {
      return;
    }

    setTaskStatus((previousTasks) => [...previousTasks, selectedTicket]);

    toast.success("Ticket added to Task Status!");
  };

  // Complete a ticket and move it to Resolved Tickets

  const handleCompleteTicket = (completedTicket) => {
    //  Remove from Task Status
    setTaskStatus((previousTasks) =>
      previousTasks.filter((task) => task.id !== completedTicket.id),
    );

    // Add to Resolved Tickets/list
    setResolvedTickets((previousResolved) => [
      ...previousResolved,
      completedTicket,
    ]);

    // Remove from Customer Tickets list
    setTickets((previousTickets) =>
      previousTickets.filter((ticket) => ticket.id !== completedTicket.id),
    );

    toast.success("Ticket resolved successfully!");
  };

  return (
    <div>
      <StatisticsCard
        inProgressCount={taskStatusTickets.length}
        resolvedCount={resolvedTickets.length}
      ></StatisticsCard>

      {/* Cards */}

      <Container>
        <div className="grid grid-cols-12 gap-4">
          {/* left side */}
          <div className="col-span-12 lg:col-span-9">
            <h2 className="text-2xl font-semibold text-[#34485A]">
              Customer Tickets
            </h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 ">
              {tickets.map((item) => {
                return (
                  <div>
                    <CustomerTicketsCard
                      key={item.id}
                      item={item}
                      onSelect={handleSelectTicket}
                    ></CustomerTicketsCard>
                  </div>
                );
              })}
            </div>
          </div>
          {/* right side */}
          <div className="col-span-12 lg:col-span-3">
            <h2 className="text-2xl font-semibold">Task Status </h2>

            {taskStatusTickets.length === 0 && (
              <p className="text-base text-[#627382] mt-4">
                Select a ticket to add to Task Status
              </p>
            )}

            <div className="mt-4 space-y-4">
              {taskStatusTickets.map((task) => (
                <div
                  key={task.id}
                  className="rounded-lg border border-gray-200 p-4 shadow-sm"
                >
                  <h3>{task.title}</h3>
                  <button
                    onClick={() => handleCompleteTicket(task)}
                    className="mt-4 w-full rounded-md  bg-[#02A53B] py-2 text-white"
                  >
                    Complete
                  </button>
                </div>
              ))}
            </div>

            {/* Resolved list  */}

            <div className="mt-8">
              <h2 className="text-2xl font-semibold">Resolved List</h2>
              {resolvedTickets.length === 0 && (
                <p className="mt-4 text-[#627382]">
                  {" "}
                  No resolved tickets yet .{" "}
                </p>
              )}
              <div className="mt-4 space-y-3">
                {resolvedTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="rounded-lg border border-green-200 bg-green-50 p-4"
                  >
                    <h3 className="font-medium text-[#34485A]">
                      {ticket.title}
                    </h3>

                    <p className="mt-2 text-sm text-green-700">
                      Resolved successfully
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default IssuesManagement;
