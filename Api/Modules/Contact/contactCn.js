
import { catchAsync, HandleERROR } from "vanta-api";
import Contact from "./contactMd.js";

// Create Contact
export const create = catchAsync(async (req, res, next) => {
  const { fullName, email, phone, subject, message } = req.body;

  const contact = await Contact.create({
    fullName,
    email,
    phone,
    subject,
    message,
    userId: req.userId || null,
  });

  return res.status(201).json({
    success: true,
    message: "Your message has been submitted successfully",
    data: contact,
  });
});

// Get All Contacts
export const getAll = catchAsync(async (req, res, next) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Number(req.query.limit) || 10, 100);
  const skip = (page - 1) * limit;
  const sort = req.query.sort || "-createdAt";

  const filter = {};

  if (req.query.status) {
    filter.status = req.query.status;
  }

  const [contacts, total] = await Promise.all([
    Contact.find(filter)
      .populate("userId", "fullName email")
      .populate("repliedBy", "fullName")
      .sort(sort)
      .skip(skip)
      .limit(limit),

    Contact.countDocuments(filter),
  ]);

  return res.status(200).json({
    success: true,
    results: contacts.length,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    data: contacts,
  });
});

// Get One Contact
export const getOne = catchAsync(async (req, res, next) => {
  const contact = await Contact.findById(req.params.id)
    .populate("userId", "fullName email")
    .populate("repliedBy", "fullName");

  if (!contact) {
    return next(new HandleERROR("Contact not found", 404));
  }

  return res.status(200).json({
    success: true,
    data: contact,
  });
});

// Reply To Contact
export const reply = catchAsync(async (req, res, next) => {
  const { reply } = req.body;

  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    return next(new HandleERROR("Contact not found", 404));
  }

  if (contact.status === "closed") {
    return next(new HandleERROR("Cannot reply to a closed contact", 400));
  }

  contact.reply = reply;
  contact.status = "answered";
  contact.repliedBy = req.userId;
  contact.repliedAt = new Date();

  await contact.save();

  return res.status(200).json({
    success: true,
    message: "Reply submitted successfully",
    data: contact,
  });
});

// Update Contact Status
export const update = catchAsync(async (req, res, next) => {
  const { status } = req.body;

  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    return next(new HandleERROR("Contact not found", 404));
  }

  contact.status = status;

  await contact.save();

  return res.status(200).json({
    success: true,
    message: "Contact status updated successfully",
    data: contact,
  });
});

// Delete Contact
export const remove = catchAsync(async (req, res, next) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);

  if (!contact) {
    return next(new HandleERROR("Contact not found", 404));
  }

  return res.status(200).json({
    success: true,
    message: "Contact deleted successfully",
  });
});
