import Career from '../models/Career.js';
import Message from '../models/Message.js';
import Project from '../models/Project.js';
import AdminUser from '../models/AdminUser.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { fileUrl } from '../middleware/upload.js';
import Service from '../models/Service.js';

function mapProject(project) {
  return {
    id: String(project._id),
    name: project.name,
    client: project.client,
    status: project.status,
    progress: project.progress,
    image: project.image || '',
    video: project.video || '',
    description: project.description,
    details: project.details || '',
    projectLink: project.projectLink || '',
    githubLink: project.githubLink || '',
    technologies: project.technologies || '',
    startDate: project.startDate || '',
    endDate: project.endDate || '',
    featured: Boolean(project.featured),
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
  };
}

function mapCareer(career) {
  return {
    id: String(career._id),
    title: career.title,
    description: career.description,
    salary: career.salary,
    requirement: career.requirement,
    qualification: career.qualification,
    jobType: career.jobType || 'Full Time',
    status: career.status,
    featured: Boolean(career.featured),
    createdAt: career.createdAt,
    updatedAt: career.updatedAt,
  };
}

function mapMessage(message) {
  return {
    id: String(message._id),
    name: message.name,
    email: message.email,
    subject: message.subject,
    message: message.message,
    unread: Boolean(message.unread),
    time: message.createdAt,
    createdAt: message.createdAt,
  };
}

function projectFromBody(body, existing = {}) {
  const featuredValue = body.featured;
  const featured =
    featuredValue === true ||
    featuredValue === 'true' ||
    featuredValue === 'on' ||
    featuredValue === '1';

  return {
    name: (body.projectName || body.name || existing.name || '').trim(),
    client: (body.client || existing.client || '').trim(),
    status: body.status || existing.status || 'In Progress',
    progress: Number(body.progress ?? existing.progress ?? 0),
    description: (body.description || existing.description || '').trim(),
    details: (body.details || existing.details || '').trim(),
    projectLink: (body.projectLink || existing.projectLink || '').trim(),
    githubLink: (body.githubLink || existing.githubLink || '').trim(),
    technologies: (body.technologies || existing.technologies || '').trim(),
    startDate: body.startDate || existing.startDate || '',
    endDate: body.endDate || existing.endDate || '',
    featured,
    image: existing.image || '',
    video: existing.video || '',
  };
}

export const getDashboard = asyncHandler(async (_req, res) => {
  const [users, projects, careers, messages, recentProjects, recentMessages, recentUsers] =
    await Promise.all([
      AdminUser.countDocuments(),
      Project.countDocuments(),
      Career.countDocuments(),
      Message.countDocuments(),
      Project.find().sort({ updatedAt: -1 }).limit(5),
      Message.find().sort({ createdAt: -1 }).limit(5),
      AdminUser.find().sort({ createdAt: -1 }).limit(5).select('-passwordHash'),
    ]);

  const unreadMessages = await Message.countDocuments({ unread: true });

  const activities = [
    ...recentUsers.map((user) => ({
      user: user.name,
      action: `created a ${user.role} account`,
      time: user.createdAt,
      avatar: user.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
    })),
    ...recentProjects.map((project) => ({
      user: 'Admin',
      action: `updated project "${project.name}"`,
      time: project.updatedAt,
      avatar: 'AD',
    })),
  ]
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 6);

  res.json({
    stats: {
      users,
      projects,
      careers,
      messages,
      unreadMessages,
    },
    recentProjects: recentProjects.map(mapProject),
    recentMessages: recentMessages.map(mapMessage),
    activities,
  });
});

export const listProjects = asyncHandler(async (_req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects.map(mapProject));
});

export const createProject = asyncHandler(async (req, res) => {
  const payload = projectFromBody(req.body);
  if (!payload.name || !payload.client || !payload.description) {
    return res.status(400).json({ message: 'Project name, client, and description are required.' });
  }

  if (req.files?.image?.[0]) payload.image = fileUrl(req, req.files.image[0]);
  if (req.files?.video?.[0]) payload.video = fileUrl(req, req.files.video[0]);

  const project = await Project.create(payload);
  res.status(201).json(mapProject(project));
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    return res.status(404).json({ message: 'Project not found.' });
  }

  const payload = projectFromBody(req.body, project.toObject());
  if (req.files?.image?.[0]) payload.image = fileUrl(req, req.files.image[0]);
  if (req.files?.video?.[0]) payload.video = fileUrl(req, req.files.video[0]);

  Object.assign(project, payload);
  await project.save();
  res.json(mapProject(project));
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) {
    return res.status(404).json({ message: 'Project not found.' });
  }
  res.json({ message: 'Project deleted.' });
});

export const listCareers = asyncHandler(async (_req, res) => {
  const careers = await Career.find().sort({ createdAt: -1 });
  res.json(careers.map(mapCareer));
});

export const createCareer = asyncHandler(async (req, res) => {
  const { title, description, salary, requirement, qualification, jobType, status, featured } = req.body;
  if (!title || !description || !salary || !requirement || !qualification) {
    return res.status(400).json({ message: 'All career fields are required.' });
  }

  const career = await Career.create({
    title: title.trim(),
    description: description.trim(),
    salary: salary.trim(),
    requirement: requirement.trim(),
    qualification: qualification.trim(),
    jobType: jobType || 'Full Time',
    status: status || 'Open',
    featured: Boolean(featured),
  });

  res.status(201).json(mapCareer(career));
});

export const updateCareer = asyncHandler(async (req, res) => {
  const career = await Career.findById(req.params.id);
  if (!career) {
    return res.status(404).json({ message: 'Career not found.' });
  }

  const fields = ['title', 'description', 'salary', 'requirement', 'qualification', 'jobType', 'status'];
  for (const field of fields) {
    if (req.body[field] !== undefined) {
      career[field] = typeof req.body[field] === 'string' ? req.body[field].trim() : req.body[field];
    }
  }
  if (req.body.featured !== undefined) {
    career.featured = Boolean(req.body.featured);
  }

  await career.save();
  res.json(mapCareer(career));
});

export const deleteCareer = asyncHandler(async (req, res) => {
  const career = await Career.findByIdAndDelete(req.params.id);
  if (!career) {
    return res.status(404).json({ message: 'Career not found.' });
  }
  res.json({ message: 'Career deleted.' });
});

export const listMessages = asyncHandler(async (_req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json(messages.map(mapMessage));
});

export const createPublicMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'Name, email, subject, and message are required.' });
  }

  const saved = await Message.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: subject.trim(),
    message: message.trim(),
  });

  res.status(201).json(mapMessage(saved));
});

export const updateMessage = asyncHandler(async (req, res) => {
  const message = await Message.findById(req.params.id);
  if (!message) {
    return res.status(404).json({ message: 'Message not found.' });
  }

  if (typeof req.body.unread === 'boolean') {
    message.unread = req.body.unread;
  }

  await message.save();
  res.json(mapMessage(message));
});

export const deleteMessage = asyncHandler(async (req, res) => {
  const message = await Message.findByIdAndDelete(req.params.id);
  if (!message) {
    return res.status(404).json({ message: 'Message not found.' });
  }
  res.json({ message: 'Message deleted.' });
});


// Add this mapper function alongside mapProject / mapCareer
function mapService(service) {
  return {
    id: String(service._id),
    title: service.title,
    subtitle: service.subtitle || '',
    description: service.description,
    price: service.price,
    pricingType: service.pricingType || 'Fixed',
    features: service.features,
    deliverables: service.deliverables,
    status: service.status,
    featured: Boolean(service.featured),
    createdAt: service.createdAt,
    updatedAt: service.updatedAt,
  };
}

// Add these exports to your existing adminController.js
export const listServices = asyncHandler(async (_req, res) => {
  const services = await Service.find().sort({ createdAt: -1 });
  res.json(services.map(mapService));
});

export const createService = asyncHandler(async (req, res) => {
  const { title, description, price, features, deliverables, subtitle, pricingType, status, featured } = req.body;
  if (!title || !description || !price || !features || !deliverables) {
    return res.status(400).json({ message: 'Title, description, price, features, and deliverables are required.' });
  }

  const service = await Service.create({
    title: title.trim(),
    subtitle: (subtitle || '').trim(),
    description: description.trim(),
    price: price.trim(),
    pricingType: pricingType || 'Fixed',
    features: features.trim(),
    deliverables: deliverables.trim(),
    status: status || 'Active',
    featured: Boolean(featured),
  });

  res.status(201).json(mapService(service));
});

export const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    return res.status(404).json({ message: 'Service not found.' });
  }

  const fields = ['title', 'subtitle', 'description', 'price', 'pricingType', 'features', 'deliverables', 'status'];
  for (const field of fields) {
    if (req.body[field] !== undefined) {
      service[field] = typeof req.body[field] === 'string' ? req.body[field].trim() : req.body[field];
    }
  }
  if (req.body.featured !== undefined) {
    service.featured = Boolean(req.body.featured);
  }

  await service.save();
  res.json(mapService(service));
});

export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) {
    return res.status(404).json({ message: 'Service not found.' });
  }
  res.json({ message: 'Service deleted.' });
});