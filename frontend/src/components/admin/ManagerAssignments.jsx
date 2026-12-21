import AssignmentsTable from "./AssignmentsTable"

function ManagerAssignments() {
  return (
    <section id="assignments" className="mb-[35px] scroll-mt-[95px]">

      <div className="mb-8">
        <h2
          className="mb-1 text-[19px] font-bold"
          style={{ color: "var(--theme-primary)" }}
        >
          Manager Assignments
        </h2>

        <p className="text-[12px] text-[#8792a2]">
          View employee-to-manager reporting relationships.
        </p>

        <AssignmentsTable />
      </div>

    </section>
  )
}

export default ManagerAssignments
