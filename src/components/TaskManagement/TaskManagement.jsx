const TaskManagement = ({ task, handleCompleteTicket }) => {
  return (
    <div className="rounded-lg border border-gray-200 p-4 shadow-sm">
      <h3> {task.title} </h3>
      <button
        onClick={() => handleCompleteTicket(task)}
        className="mt-4 w-full rounded-md  bg-[#02A53B] py-2 text-white"
      >
        Complete
      </button>
    </div>
  );
};

export default TaskManagement;
