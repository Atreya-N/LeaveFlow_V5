import CreateUserForm from "./CreateUserForm"
import UsersTable from "./UsersTable"
import ManagerAssignmentManagement from "./ManagerAssignments"
import PaidLeaveAllocation from "./PaidLeaveAllocation"

function UserManagement({ mode = "management" }) {
  if (mode === "overview") {
    return (
      <section id="overview-users" className="mb-[35px]">
        <UsersTable />
      </section>
    )
  }

  return (
    <section id="users" className="mb-[35px]">
      <div className="mb-5">
        <h2
          className="mb-1 text-[19px] font-bold"
          style={{ color: "var(--theme-primary)" }}
        >
          User Management
        </h2>

        <p className="text-[12px] text-[#8792a2]">
          Create, view and manage system users, roles, manager assignments and paid leave balances.
        </p>
      </div>

      <CreateUserForm />

      <UsersTable />

      <ManagerAssignmentManagement />

      <PaidLeaveAllocation />
    </section>
  )
}

export default UserManagement