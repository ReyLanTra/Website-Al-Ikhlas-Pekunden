module.exports = (admin) => {
  if (!admin.verified) return null;

  if (admin.role === "high_admin") {
    return {
      label: "High Admin",
      icon: "",
      class: "badge-high"
    };
  }

  if (admin.role === "main_admin") {
    return {
      label: "Main Admin",
      icon: "",
      class: "badge-main"
    };
  }

  return null;
};
