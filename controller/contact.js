import { mongoService } from "../services/mongodbService.js";

// src/controllers/contacts.controller.js

export const createContact = async (req, res) => {
  try {
    const Contact = mongoService.model("Contact");
    const ActivityLog = mongoService.model("ActivityLog");

    const data = {
      ...req.body,
      owner: req.user.id,
    };

    const newContact = await Contact.create(data);

    await ActivityLog.create({
      user: req.user.id,
      action: "create",
      target: newContact._id,
    });

    return res.status(201).json({
      message: "Contact created successfully",
      contact: newContact,
    });
  } catch (err) {
    console.error("CreateContact error:", err.message);
    return res.status(500).json({
      message: "Failed to create contact",
      error: err.message,
    });
  }
};


export const getContacts = async (req, res) => {
  try {
    const Contact = mongoService.model("Contact");

    const { page = 1, limit = 10, q, status } = req.query;

    const query = { owner: req.user.id };

    if (q) {
      query.$or = [
        { name: new RegExp(q, "i") },
        { email: new RegExp(q, "i") },
      ];
    }

    if (status) query.status = status;

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: { createdAt: -1 },
    };
    

    const result = await Contact.paginate(query, options);

    return res.status(200).json({
      message: "Contacts fetched successfully",
      ...result, // includes docs, totalDocs, totalPages, page, limit
    });
  } catch (err) {
    console.error("GetContacts error:", err.message);
    return res.status(500).json({
      message: "Failed to fetch contacts",
      error: err.message,
    });
  }
};


export const updateContact = async (req, res) => {
  try {
    const Contact = mongoService.model("Contact");
    const ActivityLog = mongoService.model("ActivityLog");

    const { id } = req.params;

    const updated = await Contact.findOneAndUpdate(
      { _id: id, owner: req.user.id },
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Contact not found" });
    }

    await ActivityLog.create({
      user: req.user.id,
      action: "update",
      target: id,
    });

    return res.status(200).json({
      message: "Contact updated successfully",
      contact: updated,
    });
  } catch (err) {
    console.error("UpdateContact error:", err.message);
    return res.status(500).json({
      message: "Failed to update contact",
      error: err.message,
    });
  }
};


export const deleteContact = async (req, res) => {
  try {
    const Contact = mongoService.model("Contact");
    const ActivityLog = mongoService.model("ActivityLog");

    const { id } = req.params;

    const deleted = await Contact.findOneAndDelete({
      _id: id,
      owner: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Contact not found" });
    }

    await ActivityLog.create({
      user: req.user.id,
      action: "delete",
      target: id,
    });

    return res.status(200).json({
      message: "Contact deleted successfully",
    });
  } catch (err) {
    console.error("DeleteContact error:", err.message);
    return res.status(500).json({
      message: "Failed to delete contact",
      error: err.message,
    });
  }
};
export const getActivityLogs = async (req, res) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    const ActivityLog = mongoService.model("ActivityLog");
    const logs = await ActivityLog.paginate(
      {},
      {
        page,
        limit,
        sort: { createdAt: -1 }
      }
    );

    return res.json({
      docs: logs.docs,
      totalDocs: logs.totalDocs,
      page: logs.page,
      limit: logs.limit,
      totalPages: logs.totalPages
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};
