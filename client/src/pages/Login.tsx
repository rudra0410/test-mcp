import { useState } from "react";

const imgFrame1618873661 =
  "https://www.figma.com/api/mcp/asset/e0b68eb0-1441-4f17-a398-c42b30694e77";
const imgVector7092 =
  "https://www.figma.com/api/mcp/asset/03b16422-3d51-4fd8-8bc3-6b4b470a2268";
const imgVector7093 =
  "https://www.figma.com/api/mcp/asset/7e8a7890-fa74-446b-9685-8a053a457944";
const imgFrame1618870344 =
  "https://www.figma.com/api/mcp/asset/1da5ccee-eafd-40de-9037-b1f200626e14";
const imgFlatColorIconsGoogle =
  "https://www.figma.com/api/mcp/asset/e2000e98-e58f-4ac6-849b-e2ca722ad4fc";
const imgLogosFacebook =
  "https://www.figma.com/api/mcp/asset/8755bb20-9bfc-4a3c-bed0-5e9d3a83da01";
const imgApple =
  "https://www.figma.com/api/mcp/asset/7f76a49e-efa2-4493-8d9d-595e4296a240";
const imgNewTwitter =
  "https://www.figma.com/api/mcp/asset/e8794c93-333d-4f69-84d6-374aad5c8aee";
const imgLine2 =
  "https://www.figma.com/api/mcp/asset/39373412-d608-4265-8a9e-d1e16b78ec7a";
const imgLine3 =
  "https://www.figma.com/api/mcp/asset/082cff8d-374b-40bb-be2f-a8e187bc7a64";
const imgLine2Mobile =
  "https://www.figma.com/api/mcp/asset/1ca27ae2-24bf-4edf-9df7-dfea29334a1c";
const imgLine3Mobile =
  "https://www.figma.com/api/mcp/asset/1c151343-e31b-4296-b461-4e0009edb851";
const imgFlatColorIconsGoogleMobile =
  "https://www.figma.com/api/mcp/asset/371adffc-3c18-4922-87ba-60b2d6b3dd9b";
const imgLogosFacebookMobile =
  "https://www.figma.com/api/mcp/asset/812a9950-8d40-477a-ad3a-a8ddab3202e0";
const imgAppleMobile =
  "https://www.figma.com/api/mcp/asset/c4ea1789-01be-42ce-a1cb-62cc36509940";
const imgNewTwitterMobile =
  "https://www.figma.com/api/mcp/asset/16af607a-cbf0-4525-ace5-18c03a6fce3c";
const imgViewOff =
  "https://www.figma.com/api/mcp/asset/0d66e09d-c02a-450e-8db5-8a413acaee44";

const Login = () => {
  const [email, setEmail] = useState("helloexample@gmail.com");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted", { email, password, remember });
  };

  const socialProvidersDesktop = [
    { src: imgFlatColorIconsGoogle, alt: "Continue with Google" },
    { src: imgLogosFacebook, alt: "Continue with Facebook" },
    { src: imgApple, alt: "Continue with Apple" },
    { src: imgNewTwitter, alt: "Continue with X" },
  ];

  const socialProvidersMobile = [
    { src: imgFlatColorIconsGoogleMobile, alt: "Continue with Google" },
    { src: imgLogosFacebookMobile, alt: "Continue with Facebook" },
    { src: imgAppleMobile, alt: "Continue with Apple" },
    { src: imgNewTwitterMobile, alt: "Continue with X" },
  ];

  return (
    <div 
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-3 py-3 text-white md:px-4 md:py-5"
      style={{
        backgroundImage: `url(${imgFrame1618873661})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* background glows */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="absolute -left-52 top-24 h-[620px] w-[620px] opacity-40">
          <img
            src={imgVector7092}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
        <div className="absolute -left-24 top-[-120px] h-[620px] w-[620px] opacity-35 md:hidden">
          <img
            src={imgVector7093}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-[1080px] flex-col gap-3">
        {/* Glassmorphism form panel */}
        <div
          className="relative flex flex-col justify-center gap-3 rounded-2xl px-4 pb-4 pt-4 md:max-w-[500px] md:mx-auto md:px-7 md:pb-8 md:pt-9"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.06))",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.15)",
          }}
        >
          {/* Gradient overlay for extra depth */}
          <div 
            className="absolute inset-0 rounded-2xl opacity-30 pointer-events-none"
            style={{
              background: "radial-gradient(circle at top left, rgba(173, 255, 0, 0.1), transparent 50%)",
            }}
          ></div>

          <div
            className="relative mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#adff00] shadow-lg"
            style={{
              boxShadow: "0 4px 20px rgba(173, 255, 0, 0.5), 0 0 0 3px rgba(173, 255, 0, 0.2)",
            }}
            data-node-id="0:143"
          >
            <img src={imgFrame1618870344} alt="Lock" className="h-5 w-5" />
          </div>

          <div className="relative text-center md:text-left" data-node-id="0:122">
            <h1 className="text-[21px] font-semibold leading-tight tracking-tight md:text-[30px] drop-shadow-lg">
              Welcome back!
            </h1>
            <p className="mt-1 text-[11px] text-[#e0e0e0] md:mt-2 md:text-[15px] drop-shadow">
              Welcome back! Please enter your details.
            </p>
          </div>

          <div
            className="relative grid grid-cols-4 gap-2 md:w-[404px] md:mx-auto"
            data-node-id="0:125"
          >
            <div className="col-span-4 grid grid-cols-4 gap-3 md:hidden">
              {socialProvidersMobile.map((item, index) => (
                <button
                  key={item.alt}
                  type="button"
                  aria-label={item.alt}
                  className="group relative flex h-[42px] items-center justify-center rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
                  style={{
                    background: "linear-gradient(145deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "radial-gradient(circle at center, rgba(173, 255, 0, 0.15), transparent 70%)",
                    }}
                  ></div>
                  <img src={item.src} alt="" className="h-6 w-6 relative z-10 transition-transform duration-300 group-hover:scale-110 group-active:scale-90" />
                </button>
              ))}
            </div>
            <div className="col-span-4 hidden grid-cols-4 gap-4 md:grid">
              {socialProvidersDesktop.map((item, index) => (
                <button
                  key={item.alt}
                  type="button"
                  aria-label={item.alt}
                  className="group relative flex h-[46px] items-center justify-center rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:-translate-y-1 active:scale-95 active:translate-y-0"
                  style={{
                    background: "linear-gradient(145deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "radial-gradient(circle at center, rgba(173, 255, 0, 0.15), transparent 70%)",
                    }}
                  ></div>
                  <div
                    className="absolute inset-0 opacity-0 group-active:opacity-100 transition-opacity duration-150"
                    style={{
                      background: "radial-gradient(circle at center, rgba(173, 255, 0, 0.25), transparent 60%)",
                    }}
                  ></div>
                  <img src={item.src} alt="" className="h-6 w-6 relative z-10 transition-transform duration-300 group-hover:scale-110 group-active:scale-90" />
                </button>
              ))}
            </div>
          </div>

          <div
            className="relative flex items-center gap-2 text-[10px] text-white md:w-[404px] md:mx-auto"
            data-node-id="0:118"
          >
            <div className="relative flex-1 md:hidden">
              <img
                src={imgLine2Mobile}
                alt=""
                className="h-px w-full object-cover"
              />
            </div>
            <div className="relative hidden flex-1 md:block">
              <img src={imgLine2} alt="" className="h-px w-full object-cover" />
            </div>
            <span className="whitespace-nowrap text-[10px] font-medium drop-shadow">
              OR
            </span>
            <div className="relative flex-1 md:hidden">
              <img
                src={imgLine3Mobile}
                alt=""
                className="h-px w-full object-cover"
              />
            </div>
            <div className="relative hidden flex-1 md:block">
              <img src={imgLine3} alt="" className="h-px w-full object-cover" />
            </div>
          </div>

          <div className="relative space-y-3 md:w-[404px] md:mx-auto" data-node-id="0:93">
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-white md:text-base drop-shadow"
              >
                Email <span className="text-[#ff004d]">*</span>
              </label>
              <div 
                className="relative flex items-center rounded-lg px-4 py-[12px] md:rounded-xl md:py-4 transition-all duration-300"
                style={{
                  background: "rgba(31, 40, 40, 0.6)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  boxShadow: "inset 2px 2px 4px rgba(17, 24, 24, 0.3), inset -2px -2px 4px rgba(17, 24, 24, 0.3)",
                }}
              >
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="w-full bg-transparent text-[14px] text-[#f3f3f3] outline-none placeholder:text-[#f3f3f3] md:text-[16px]"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="helloexample@gmail.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-white md:text-base drop-shadow"
              >
                Password <span className="text-[#ff004d]">*</span>
              </label>
              <div 
                className="relative flex items-center gap-3 rounded-lg px-4 py-[12px] md:rounded-xl md:py-4 transition-all duration-300"
                style={{
                  background: "rgba(31, 40, 40, 0.6)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  boxShadow: "inset 2px 2px 4px rgba(17, 24, 24, 0.3), inset -2px -2px 4px rgba(17, 24, 24, 0.3)",
                }}
              >
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-transparent text-[16px] font-bold tracking-[-0.02em] text-[#f3f3f3] outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="grid h-5 w-5 place-items-center transition-transform duration-200 hover:scale-110 active:scale-90"
                >
                  <img src={imgViewOff} alt="" className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              className="relative flex items-center justify-between text-xs text-white md:text-[13px]"
              data-node-id="0:110"
            >
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 accent-[#adff00] cursor-pointer transition-transform duration-200 group-hover:scale-110"
                />
                <span className="drop-shadow">Remember for 30 days</span>
              </label>
              <a className="underline underline-offset-2 hover:text-[#adff00] transition-colors duration-200 drop-shadow" href="#">
                Forgot password
              </a>
            </div>

            <button
              onClick={handleSubmit}
              className="relative mt-1.5 w-full rounded-lg px-4 py-3 text-base font-semibold text-[#283232] md:rounded-xl md:text-lg md:py-[14px] overflow-hidden group transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #adff00 0%, #9ee600 100%)",
                boxShadow: "0 4px 15px rgba(173, 255, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 3px rgba(0, 0, 0, 0.3)",
              }}
              data-node-id="0:116"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(135deg, transparent 0%, rgba(255, 255, 255, 0.2) 50%, transparent 100%)",
                }}
              ></div>
              <div
                className="absolute inset-0 opacity-0 group-active:opacity-100 transition-opacity duration-150"
                style={{
                  background: "rgba(0, 0, 0, 0.1)",
                }}
              ></div>
              <span className="relative z-10 drop-shadow">Login</span>
            </button>
          </div>

          <p
            className="relative text-center text-base text-white md:w-[404px] md:mx-auto md:text-left drop-shadow"
            data-node-id="0:92"
          >
            Don't have an account?{" "}
            <a className="font-semibold text-[#adff00] underline hover:text-[#9ee600] transition-colors duration-200" href="#">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;