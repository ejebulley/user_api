import users from "../model/user_model.js";

export const getUsers = async (req, res, next) => {
  try {
    const { role } = req.query;

    if (!role) {
      return res.status(400).json({ success: false, message: "Please provide a role" });
    }

    const data = role === "all"
      ? users
      : users.filter((user) => user.role.toLowerCase() === role.toLowerCase());

    return res.status(200).json({ success: true, message: "Users retrieved successfully", count: data.length, data });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { name, role } = req.body;
    const newUser = { id: users.length + 1, name, role };
    users.push(newUser);
    return res.status(201).json({ success: true, message: "User created successfully", data: newUser });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.userId);
    const user = users.find((u) => u.id === userId);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    Object.assign(user, req.body);

    return res.status(200).json({ success: true, message: "User updated successfully",data: user });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const userId = Number(req.params.userId);
    const index = users.findIndex((u) => u.id === userId);

    if (index === -1) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const deletedUser = users.splice(index, 1)[0];

    return res.status(200).json({ success: true, message: "User deleted successfully", data: deletedUser });
  } catch (error) {
    next(error);
  }
};