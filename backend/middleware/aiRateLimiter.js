import {rateLimit} from "express-rate-limit";
const aiRateLimiter = rateLimit({
    windowMs: 1*60*1000,  // tine kimit

    limit: 5,          // allow only only 5 requests 

    standardHeaders: true,    

    legacyHeaders:false,      // disable old headres
    message:{
        success:false,
        message:"Too many requests from this IP, please try again after a minute"
    }
});

export default aiRateLimiter;