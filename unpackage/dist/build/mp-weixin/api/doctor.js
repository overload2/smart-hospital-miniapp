"use strict";const t=require("./request.js");exports.getDoctorList=function(e){return t.request({url:"/app/doctor/list",method:"GET",data:{departmentId:e}})};
