// src/services/authApi.js

const API =
  "https://fitness-api.onrender.com/users";

// ======================
// SIGNUP
// ======================

export const signupUser = async (userData) => {
  try {
    const emailCheck = await fetch(
      `${API}?email=${encodeURIComponent(
        userData.email
      )}`
    );

    if (!emailCheck.ok) {
      throw new Error("Server Error");
    }

    const existingUsers =
      await emailCheck.json();

    if (existingUsers.length > 0) {
      throw new Error(
        "Email already exists"
      );
    }

    const response = await fetch(API, {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        ...userData,
        id: crypto.randomUUID(),
      }),
    });

    if (!response.ok) {
      throw new Error(
        "Failed to create account"
      );
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// ======================
// LOGIN
// ======================

export const loginUser = async (
  email,
  password
) => {
  try {
    const response = await fetch(
      `${API}?email=${encodeURIComponent(
        email
      )}`
    );

    if (!response.ok) {
      throw new Error("Login Failed");
    }

    const users = await response.json();

    if (!users.length) {
      return null;
    }

    const user = users[0];

    if (user.password !== password) {
      return null;
    }

    return user;
  } catch (error) {
    console.error(error);
    throw error;
  }
};