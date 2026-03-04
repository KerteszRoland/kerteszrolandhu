import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'

type EmailWithCopyProps = {
  email: string
  className?: string
  linkClassName?: string
}

export function EmailWithCopy({ email, className, linkClassName }: EmailWithCopyProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={cn('inline-flex items-center gap-1', className)}>
      <a href={`mailto:${email}`} className={cn('underline-offset-4 hover:underline', linkClassName)}>
        {email}
      </a>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        aria-label={copied ? 'Email copied' : 'Copy email'}
        title={copied ? 'Email copied' : 'Copy email'}
        onClick={handleCopyEmail}
        className="h-8 w-8"
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </Button>
    </div>
  )
}
