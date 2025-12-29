let ioInstance = null;

exports.initAdminNotify = io => {
  ioInstance = io;
};

exports.notifyAdmins = (event, payload) => {
  if (!ioInstance) return;

  ioInstance.to("admins").emit(event, payload);
};