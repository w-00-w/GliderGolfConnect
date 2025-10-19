import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroImage from "@assets/generated_images/Glider_soaring_in_blue_sky_f1561b41.png";

export default function LoginPage() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section with Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={heroImage}
          alt="Glider soaring in blue sky"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-4xl font-bold mb-2">SkyConnect</h1>
          <p className="text-base opacity-90">Join the glider pilot community</p>
        </div>
      </div>

      {/* Login Section */}
      <div className="flex-1 px-4 py-6 -mt-8 relative z-10">
        <Card className="max-w-md mx-auto p-6">
          <div className="space-y-4">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-semibold">Welcome Back</h2>
              <p className="text-sm text-muted-foreground">
                Sign in with Replit to continue to SkyConnect
              </p>
            </div>

            <Button 
              onClick={handleLogin} 
              className="w-full" 
              data-testid="button-login"
            >
              Continue with Replit
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              By signing in, you agree to our terms of service and privacy policy
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
