const Application = require('../models/Application');
const Job = require('../models/Job');

const applyToJob = async (req, res) => {
  try {
    const { coverLetter } = req.body;
    const jobId = req.params.jobId;

    const existing = await Application.findOne({ job: jobId, applicant: req.user._id });
    if (existing) return res.status(400).json({ message: 'You have already applied to this job' });

    const job = await Job.findById(jobId);
    if (!job || !job.isActive) return res.status(404).json({ message: 'Job not found or closed' });

    const resumeUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      coverLetter,
      resumeUrl,
    });

    await Job.findByIdAndUpdate(jobId, { $inc: { applicantsCount: 1 } });

    res.status(201).json(application);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ applicant: req.user._id })
      .populate('job', 'title company location type')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getJobApplications = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.jobId, postedBy: req.user._id });
    if (!job) return res.status(403).json({ message: 'Not authorized' });

    const apps = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'name email headline')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const app = await Application.findById(req.params.id).populate('job');
    if (!app) return res.status(404).json({ message: 'Application not found' });

    // Only job owner can update
    if (app.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    app.status = status;
    await app.save();
    res.json(app);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { applyToJob, getMyApplications, getJobApplications, updateApplicationStatus };
