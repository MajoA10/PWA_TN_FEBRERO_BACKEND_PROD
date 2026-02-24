// =====================================================
// 📦 CONTACT REPOSITORY
// =====================================================

import Contact from "./models/Contact.model.js";

class ContactRepository {
  async create(data) {
    return await Contact.create(data);
  }

  async findAll() {
    return await Contact.find().sort({ createdAt: -1 });
  }

  async markAsResponded(contact_id) {
    return await Contact.findByIdAndUpdate(
      contact_id,
      { responded: true },
      { new: true }
    );
  }
}

export default new ContactRepository();
