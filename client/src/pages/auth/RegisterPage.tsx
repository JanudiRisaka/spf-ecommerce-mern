// client/src/pages/auth/RegisterPage.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, fieldErrorProps } from '@/components/shared/FieldError';
import { z } from 'zod';
import { signInSchema } from '@/lib/authValidation';
import { useNavigate, Link } from 'react-router-dom';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/store/authStore';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const registrationSchema = signInSchema.extend({
  name: z.string().trim().min(1, 'Enter your full name.'),
  password: z.string().min(6, 'Use at least 6 characters for your password.'),
  confirmPassword: z.string().min(1, 'Confirm your password.'),
  termsAccepted: z.boolean().refine(Boolean, 'Agree to the Privacy Policy and Terms of Service.'),
}).refine((data) => !data.confirmPassword || data.password === data.confirmPassword, {
  path: ['confirmPassword'],
  message: 'Passwords do not match.',
});

type RegistrationData = z.infer<typeof registrationSchema>;

export default function RegisterPage() {
  const registerAccount = useAuthStore((state) => state.register);
  const navigate = useNavigate();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<RegistrationData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', termsAccepted: false },
  });

  const onSubmit = async ({ name, email, password }: RegistrationData) => {
    try {
      await registerAccount(email, password, name);
      toast.success('Your account was created and you are signed in.');
      navigate('/');
    } catch (error) {
      setError('root.serverError', {
        message: error instanceof Error ? error.message : 'Unable to create your account. Please try again.',
      });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">
            Create an Account
          </CardTitle>
          <CardDescription className="text-center">
            Join us to start framing your precious memories
          </CardDescription>
        </CardHeader>
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            {errors.root?.serverError?.message && (
              <Alert variant="destructive">{errors.root.serverError.message}</Alert>
            )}
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                {...register('name')}
                {...fieldErrorProps('name', errors.name?.message)}
                required
                disabled={isSubmitting}
              />
              <FieldError fieldId="name" message={errors.name?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                {...register('email')}
                {...fieldErrorProps('email', errors.email?.message)}
                required
                disabled={isSubmitting}
              />
              <FieldError fieldId="email" message={errors.email?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Create a password"
                {...register('password')}
                {...fieldErrorProps('password', errors.password?.message)}
                required
                disabled={isSubmitting}
                minLength={6}
              />
              <FieldError fieldId="password" message={errors.password?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                {...register('confirmPassword')}
                {...fieldErrorProps('confirmPassword', errors.confirmPassword?.message)}
                required
                disabled={isSubmitting}
                minLength={6}
              />
              <FieldError fieldId="confirmPassword" message={errors.confirmPassword?.message} />
            </div>

            {/* Privacy & Terms Checkbox */}
            <div className="flex items-start space-x-2">
              <input
                type="checkbox"
                id="terms"
                {...register('termsAccepted')}
                {...fieldErrorProps('terms', errors.termsAccepted?.message)}
                disabled={isSubmitting}
                className="mt-1"
              />
              <Label htmlFor="terms" className="text-sm">
                I agree to the{' '}
                <Link to="/privacy-policy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link to="/terms" className="text-primary hover:underline">
                  Terms of Service
                </Link>.
              </Label>
            </div>
            <FieldError fieldId="terms" message={errors.termsAccepted?.message} />
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
            <p className="text-sm text-center text-gray-600">
              Already have an account?{' '}
              <Link
                to="/auth/login"
                className="text-primary hover:text-primary/80 font-medium"
              >
                Sign in here
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}