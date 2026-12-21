
import CreateUserForm from "./CreateUserForm"
import UsersTable from "./UsersTable"
import ManagerAssignments from "./ManagerAssignments"

function UserManagement() {
  return (
    <section id="users" className="mb-[35px] scroll-mt-[95px]">

      <div className="mb-5">
        <h2
          className="mb-1 text-[19px] font-bold"
          style={{ color: "var(--theme-primary)" }}
        >
          User Management
        </h2>

        <p className="text-[12px] text-[#8792a2]">
          Create, view and manage system users and their roles.
        </p>
      </div>

      <CreateUserForm />
      <UsersTable />
      <ManagerAssignments />

    </section>
  )
}

export default UserManagement
