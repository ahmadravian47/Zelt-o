// ... existing code ...

const CLIENT_URL = process.env.CLIENT_URL;
const SERVER_URL = process.env.SERVER_URL;
const isProd = process.env.NODE_ENV === "production";
/*----------------------Auth Routes----------------------------*/
const passport = require("passport");
require("./passport");
const authRoutes = require("./routes/auth");
app.use(passport.initialize());

const oauthLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50, // higher limit for OAuth redirects
  message: "Too many OAuth requests. Try again later."
});

/* -------------------- GLOBAL MIDDLEWARE -------------------- */

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

// ... existing code ...

// Add GitHub OAuth routes
app.use("/auth", privateCors, authRoutes);

// ... existing code ...