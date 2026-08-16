import { dashboardData, ordersData, productsData, profileData, settingsData, usersData } from "../data/dummyData";



const delay = (ms = 500) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};


// Dashboard api

export const getDashboard = async () => {
  await delay();

  return dashboardData;
}

// User Api

export const getUsers = async (page = 1, limit = 10) => {
  await delay();

  const start = (page - 1) * limit;
  const end = start + limit;

  const items = usersData.items.slice(start, end);

  return {
    items,
    total: usersData.total,
    page,
    limit,
  };

};

// Product Api

export const getProducts = async () => {
  await delay();

  return productsData;
};


// Orders api

export const getOrders = async () => {
  await delay();

  return ordersData;
}


// Settings Data api

export const getSettings = async () => {
  await delay();

  return settingsData;
}


export const getProfile = async () => {
  await delay();

  return profileData;
}

export const logout = async () => {
  await delay();

  return {
    success: true,
    message: "Logged out successfully"
  };
}



export const api = {
  getDashboard,
  getUsers,
  getProducts,
  getOrders,
  getSettings,
  getProfile,
  logout,
};
