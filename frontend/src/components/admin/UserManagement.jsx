import CreateUserForm from "./CreateUserForm"
import UsersTable from "./UsersTable"

function UserManagement() {
  return (
    <section id="users" className="mb-[35px] scroll-mt-[95px]">

      <div className="mb-5">
        <h2 className="mb-1 text-[19px] font-bold text+-[#243b64]">
          User Management
        </h2>
        <p className="mb-4 text-[12px] text-[#8792a2]">
          Create, view and manage system users and their roles.
        </p>
        <CreateUserForm />
        <UsersTable />
      </div>

    </section>
  )
}

export default UserManagement