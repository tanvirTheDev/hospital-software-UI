import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/store/authStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import * as z from 'zod';
import logo from "../assets/Rectangle 1.png";

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().default(false),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const { setUser, setToken } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const form = useForm<LoginFormData>({
    // @ts-ignore
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
      // @ts-ignore - zod default handles this but RHF types can be strict
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        if (data.username === 'admin' && data.password === 'admin') {
            const user = { id: '1', username: 'admin', role: 'admin' };
            setUser(user);
            setToken('dummy-token');
            navigate('/hospital-worklist');
        } else {
            form.setError('root', { message: 'Invalid credentials' });
        }
        setLoading(false);
    }, 1000);
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{
        background: 'linear-gradient(177.06deg, #E9B8B8 2.44%, #6FA9D8 39.23%, #7C89CD 85.22%, #8267E5 103.13%)'
      }}
    >
      
      {/* Logo Section */}
      <div className="mb-8">
        <div className="w-24 h-24 bg-gradient-to-br from-green-600 to-green-800 rounded-lg flex items-center justify-center shadow-lg border-2 border-yellow-500">
           {/* Placeholder for the specific logo in the image */}
          <img src={logo} alt="Logo" className="w-full h-full object-contain" />
        </div>
      </div>

      <Card className="w-full max-w-md bg-white shadow-xl border-none rounded-none py-10 px-6">
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit as any)} className="space-y-6">
              <FormField
                control={form.control as any}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        placeholder="Username" 
                        {...field} 
                        className="rounded-full border-gray-400 h-10 px-4"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control as any}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="Password" 
                        {...field} 
                        className="rounded-full border-gray-400 h-10 px-4"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-between text-sm">
                  <FormField
                      control={form.control as any}
                      name="rememberMe"
                      render={({ field }) => (
                          <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                              <FormLabel className="font-normal text-gray-700">Remember Me</FormLabel>
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                  className="data-[state=checked]:bg-blue-500 border-blue-500 rounded-none w-5 h-5"
                                />
                              </FormControl>
                          </FormItem>
                      )}
                  />
                  <a href="#" className="text-gray-700 hover:underline">Forget Password</a>
              </div>

              {form.formState.errors.root && (
                     <p className="text-sm text-red-500 text-center">{form.formState.errors.root.message}</p>
                )}

              <Button 
                type="submit" 
                className="w-full bg-[#8b9cf1] hover:bg-[#7a8ce6] text-white rounded-md h-10 text-lg font-medium transition-colors border border-indigo-200" 
                disabled={loading}
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Login
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* Footer Section */}
      <div className="mt-8 text-center text-white/90">
        <p className="text-sm font-medium">Reporting Hotline</p>
        <p className="text-sm font-bold tracking-wider">01672482302, 01624497398</p>
      </div>
    </div>
  );
}
