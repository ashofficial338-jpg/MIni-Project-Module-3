// src/services/authApi.js

const API = "http://localhost:4000/users";


// =============================
// ✅ SIGNUP USER
// =============================

export const signupUser = async (userData) => {

  try {

    // ✅ Check Existing Email
    const checkUser = await fetch(
      `${API}?email=${userData.email}`
    );

    const existingUser = await checkUser.json();

    // ✅ Duplicate Email
    if (existingUser.length > 0) {
      throw new Error("Email already exists");
    }

    // ✅ Create User
    const response = await fetch(API, {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(userData),
    });

    // ✅ Error Handling
    if (!response.ok) {
      throw new Error("Signup Failed");
    }

    const data = await response.json();

    return data;

  } catch (error) {

    console.log("SIGNUP ERROR:", error);

    throw error;
  }
};


// =============================
// ✅ LOGIN USER
// =============================

export const loginUser = async (
  email,
  password
) => {

  try {

    const response = await fetch(
      `${API}?email=${email}`
    );

    if (!response.ok) {
      throw new Error("Login Failed");
    }

    const data = await response.json();

    // ❌ User Not Found
    if (!data || data.length === 0) {
      return null;
    }

    const user = data[0];

    // ❌ Wrong Password
    if (user.password !== password) {
      return null;
    }

    // ✅ Success
    return user;

  } catch (error) {

    console.log("LOGIN ERROR:", error);

    throw error;
  }
};