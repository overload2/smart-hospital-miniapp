"use strict";const t=require("./request.js");exports.getDepartmentList=function(){return t.request({url:"/app/department/list",method:"GET"})};
