const API = "http://localhost:4000/users";


// ======================
// ✅ SIGNUP USER (FIXED)
// ======================
export const signupUser = async (userData) => {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  // ❌ prevent fake success
  if (!response.ok) {
    throw new Error("Signup Failed");
  }

  const data = await response.json();
  return data;
};


// ======================
// ✅ LOGIN USER (FIXED SAFE)
// ======================
export const loginUser = async (email, password) => {
  try {
    // Step 1: fetch user by email only
    const response = await fetch(`${API}?email=${email}`);

    if (!response.ok) {
      throw new Error("Login Failed");
    }

    const data = await response.json();

    // Step 2: check user exists
    if (!data || data.length === 0) {
      return null;
    }

    const user = data[0];

    // Step 3: validate password
    if (user.password !== password) {
      return null;
    }

    return user;
  } catch (error) {
    console.log("LOGIN ERROR:", error);
    throw error;
  }
};