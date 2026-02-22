"use strict";const t=require("./request.js");exports.getStats=function(){return t.request({url:"/dashboard/stats",method:"GET"})};
