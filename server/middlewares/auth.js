// // Middle ware to check userid and plan 

// import { clerkClient } from "@clerk/express";


// export const auth = async (req , res , next ) => {
//     try {
        
//        const {userId , has} = await req.auth();
//        const hasPremiumPlan = await has({plan : "premium"});

//        const user = await clerkClient.users.getUser(userId)

//        if(!hasPremiumPlan && user.privateMetadata.free_usage){
//         req.free_usage = user.privateMetadata.free_usage
//        } else {
//         await clerkClient.users.updateUserMetadata(userId , {
//             privateMetadata: {
//                 free_usage: 0
//             }
//         })
//         req.free_usage = 0
//        }

//       req.plan = hasPremiumPlan ? "premium" : "free"
//       next()

//     } catch (error) {
//         res.json({ success: false , message: error.message})
//     }
// }


// import { clerkClient } from "@clerk/express";

// export const auth = async (req, res, next) => {
//   try {
//     const { userId } = req.auth; // ✅ Access directly (not req.auth())

//     if (!userId) {
//       return res.status(401).json({ success: false, message: "Unauthorized: No user ID found" });
//     }

//     // ✅ Fetch the user from Clerk
//     const user = await clerkClient.users.getUser(userId);

//     // ✅ Check if the user has a premium plan
//     const hasPremiumPlan = user.publicMetadata?.plan === "premium";

//     // ✅ Handle free usage
//     let freeUsage = user.privateMetadata?.free_usage || 0;

//     if (!hasPremiumPlan && freeUsage > 0) {
//       req.free_usage = freeUsage;
//     } else {
//       // Reset usage if exhausted or premium user
//       await clerkClient.users.updateUserMetadata(userId, {
//         privateMetadata: {
//           free_usage: 0,
//         },
//       });
//       req.free_usage = 0;
//     }

//     req.plan = hasPremiumPlan ? "premium" : "free";
//     next(); // ✅ Continue to the next middleware
//   } catch (error) {
//     console.error("Auth Middleware Error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
import { clerkClient } from "@clerk/express";

export const auth = async (req, res, next) => {
  try {
    const { userId, has } = await req.auth(); // ✅ req.auth is already available because of ClerkExpressRequireAuth
    const hasPremiumPlan = await has({ plan: "premium" });

    const user = await clerkClient.users.getUser(userId);

    if (!hasPremiumPlan && user.privateMetadata.free_usage > 0) {
      req.free_usage = user.privateMetadata.free_usage;
    } else if (!hasPremiumPlan) {
      // If no free usage left
      return res.json({ success: false, message: "You have exceeded your free usage" });
    } else {
      // Premium user
      req.free_usage = 0;
    }

    req.plan = hasPremiumPlan ? "premium" : "free";
    next();
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
