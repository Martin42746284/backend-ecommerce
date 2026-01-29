import * as userService from '../services/user.service.js';

export const getProfile = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const user = await userService.getUserById(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { first_name, last_name } = req.body;
    
    const updateData = {};
    if (first_name !== undefined) updateData.first_name = first_name;
    if (last_name !== undefined) updateData.last_name = last_name;
    
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No fields to update'
      });
    }
    
    const user = await userService.updateUser(userId, updateData);
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { current_password, new_password } = req.body;
    
    if (!current_password || !new_password) {
      return res.status(400).json({
        success: false,
        error: 'Current password and new password are required'
      });
    }
    
    if (new_password.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'New password must be at least 6 characters long'
      });
    }
    
    await userService.changePassword(userId, current_password, new_password);
    
    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    if (error.message === 'Current password is incorrect') {
      return res.status(401).json({
        success: false,
        error: 'Current password is incorrect'
      });
    }
    next(error);
  }
};

export const addAddress = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { street, city, postal_code, country, is_default } = req.body;
    
    if (!street || !city || !postal_code || !country) {
      return res.status(400).json({
        success: false,
        error: 'Street, city, postal_code, and country are required'
      });
    }
    
    const address = await userService.addAddress(userId, {
      street,
      city,
      postal_code,
      country,
      is_default: is_default || false
    });
    
    res.status(201).json({
      success: true,
      message: 'Address added successfully',
      data: address
    });
  } catch (error) {
    next(error);
  }
};

export const getAddresses = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const addresses = await userService.getUserAddresses(userId);
    
    res.json({
      success: true,
      data: addresses
    });
  } catch (error) {
    next(error);
  }
};

export const getAddressById = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { addressId } = req.params;
    
    const address = await userService.getAddressById(parseInt(addressId), userId);
    
    if (!address) {
      return res.status(404).json({
        success: false,
        error: 'Address not found'
      });
    }
    
    res.json({
      success: true,
      data: address
    });
  } catch (error) {
    next(error);
  }
};

export const updateAddress = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { addressId } = req.params;
    const { street, city, postal_code, country, is_default } = req.body;
    
    const updateData = {};
    if (street !== undefined) updateData.street = street;
    if (city !== undefined) updateData.city = city;
    if (postal_code !== undefined) updateData.postal_code = postal_code;
    if (country !== undefined) updateData.country = country;
    if (is_default !== undefined) updateData.is_default = is_default;
    
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No fields to update'
      });
    }
    
    const address = await userService.updateAddress(
      parseInt(addressId),
      userId,
      updateData
    );
    
    if (!address) {
      return res.status(404).json({
        success: false,
        error: 'Address not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Address updated successfully',
      data: address
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAddress = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { addressId } = req.params;
    
    const deleted = await userService.deleteAddress(parseInt(addressId), userId);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Address not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Address deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const setDefaultAddress = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { addressId } = req.params;
    
    const address = await userService.setDefaultAddress(parseInt(addressId), userId);
    
    if (!address) {
      return res.status(404).json({
        success: false,
        error: 'Address not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Default address set successfully',
      data: address
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAccount = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { password } = req.body;
    
    if (!password) {
      return res.status(400).json({
        success: false,
        error: 'Password is required to delete account'
      });
    }
    
    await userService.deleteAccount(userId, password);
    
    res.json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    if (error.message === 'Invalid password') {
      return res.status(401).json({
        success: false,
        error: 'Invalid password'
      });
    }
    next(error);
  }
};

export const getOrderHistory = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { page = 1, limit = 10 } = req.query;
    
    const result = await userService.getOrderHistory(userId, {
      page: parseInt(page),
      limit: parseInt(limit)
    });
    
    res.json({
      success: true,
      data: result.orders,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages
      }
    });
  } catch (error) {
    next(error);
  }
};
