const Job = require('../models/Job');

const getJobs = async (req, res) => {
  try {
    const { search, category, type, location, experience } = req.query;
    const filter = { isActive: true };
    if (search) filter.$or = [{ title: { $regex: search, $options: 'i' } }, { company: { $regex: search, $options: 'i' } }];
    if (category) filter.category = category;
    if (type) filter.type = type;
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (experience) filter.experience = experience;
    const jobs = await Job.find(filter).populate('postedBy', 'name company').sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name email company');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const createJob = async (req, res) => {
  try {
    const { title, company, location, type, category, description, requirements, skills, salaryMin, salaryMax, experience } = req.body;
    const job = await Job.create({
      title, company: company || req.user.company, location, type, category,
      description, requirements: requirements || [], skills: skills || [],
      salaryMin, salaryMax, experience, postedBy: req.user._id,
    });
    res.status(201).json(job);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, postedBy: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found or not authorized' });
    Object.assign(job, req.body);
    await job.save();
    res.json(job);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const deleteJob = async (req, res) => {
  try {
    await Job.findOneAndDelete({ _id: req.params.id, postedBy: req.user._id });
    res.json({ message: 'Job removed' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getJobs, getJobById, createJob, updateJob, deleteJob, getMyJobs };
