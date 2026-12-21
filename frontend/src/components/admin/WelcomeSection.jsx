function WelcomeSection({ user }) {
  const role = user?.role || "employee"

  const formattedRole =
    role.charAt(0).toUpperCase() + role.slice(1)

  return (
    <section className="mb-[30px]">
      <h1
        className="mb-[9px] text-[27px] font-bold"
        style={{ color: "var(--theme-primary)" }}
      >
        Welcome, {formattedRole}
      </h1>

      <p className="text-[14px] text-[#778396]">
        Monitor organisation activity and manage the LeaveFlow system.
      </p>
    </section>
  )
}

export default WelcomeSection
