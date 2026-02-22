"use strict";const e=require("./request.js");exports.getAnnouncements=function(t=5){return e.request({url:"/app/announcement/list",method:"GET",data:{limit:t}})};
