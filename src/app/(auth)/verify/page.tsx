import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Mail } from 'lucide-react'

export default function VerifyPage() {
  return (
    <Card className="w-full max-w-md text-center">
      <CardHeader>
        <div className="mx-auto mb-4 w-12 h-12 bg-accent/10 flex items-center justify-center">
          <Mail className="w-6 h-6 text-accent" />
        </div>
        <CardTitle>Check Your Email</CardTitle>
        <CardDescription>
          We sent you a magic link to sign in
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">
          Click the link in the email to sign in to your account.
          The link will expire in 24 hours.
        </p>
        <div className="pt-4 border-t border-gray-100">
          <p className="text-[9px] text-gray-400 uppercase tracking-wider">
            Didn't receive the email?
          </p>
          <p className="text-[9px] text-gray-500 mt-1">
            Check your spam folder or{' '}
            <a href="/login" className="text-accent hover:underline">
              try again
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
