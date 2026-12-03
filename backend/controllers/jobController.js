const Job =
require("../models/job");

exports.getJobs =
async (req,res)=>{

const jobs =
await Job.find();

res.json(jobs);

};

exports.addJob =
async (req,res)=>{

const job =
await Job.create(req.body);

res.json(job);

};