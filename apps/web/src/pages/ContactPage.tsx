import { type FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type ContactDetail = { icon: string; label: string; value: string }

interface FormFields {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactPage() {
  const { t } = useTranslation()
  const details = t('contact.details', { returnObjects: true }) as ContactDetail[]

  const [fields, setFields] = useState<FormFields>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  function validate(): FormErrors {
    const e: FormErrors = {}
    if (!fields.name.trim()) e.name = t('validation.required')
    if (!fields.email.trim()) e.email = t('validation.required')
    else if (!EMAIL_RE.test(fields.email)) e.email = t('validation.email')
    if (!fields.subject.trim()) e.subject = t('validation.required')
    if (!fields.message.trim()) e.message = t('validation.required')
    return e
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setSubmitted(true)
  }

  function handleChange(field: keyof FormFields, value: string) {
    setFields((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  return (
    <>
      <div
        className="py-20"
        style={{
          background:
            'linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(/images/photo-1449157291145-7efd050a4d0e-578x362.jpg) center/cover',
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button
              asChild
              variant="outline"
              className="border-white/60 text-white bg-transparent hover:bg-brand hover:border-brand hover:text-white"
            >
              <a href="/">
                <i className="fa fa-home" />
              </a>
            </Button>
            <span className="text-white text-2xl font-bold">{t('contact.heroTitle')}</span>
          </div>
        </div>
      </div>

      <div className="w-full bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="group flex gap-4 items-center bg-neutral-50 rounded-xl p-5 border border-neutral-100 hover:border-brand hover:shadow-md transition-all duration-300"
              >
                <div className="shrink-0 w-14 h-14 rounded-full border-2 border-neutral-200 group-hover:border-brand flex items-center justify-center text-xl text-neutral-400 group-hover:text-brand transition-all">
                  <i className={`fa ${detail.icon}`} />
                </div>
                <div>
                  <span className="text-xs text-neutral-400 block mb-1 font-medium uppercase tracking-wide">
                    {detail.label}
                  </span>
                  <span className="text-base font-bold text-neutral-800">{detail.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full py-10 bg-[#f8f8f8]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-neutral-800">{t('contact.form.title')}</h2>
            <p className="text-neutral-500 mt-2 text-sm">{t('contact.form.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-neutral-100">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                    <i className="fa fa-check text-green-500 text-2xl" />
                  </div>
                  <p className="text-neutral-700 font-medium">{t('contact.form.success')}</p>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                  <div className="space-y-1.5">
                    <Label htmlFor="name">{t('contact.form.fields.name.label')}</Label>
                    <Input
                      id="name"
                      placeholder={t('contact.form.fields.name.placeholder')}
                      value={fields.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={errors.name ? 'border-red-400 focus-visible:ring-red-400' : ''}
                    />
                    {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="email">{t('contact.form.fields.email.label')}</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t('contact.form.fields.email.placeholder')}
                        value={fields.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className={errors.email ? 'border-red-400 focus-visible:ring-red-400' : ''}
                      />
                      {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="subject">{t('contact.form.fields.subject.label')}</Label>
                      <Input
                        id="subject"
                        placeholder={t('contact.form.fields.subject.placeholder')}
                        value={fields.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        className={
                          errors.subject ? 'border-red-400 focus-visible:ring-red-400' : ''
                        }
                      />
                      {errors.subject && <p className="text-xs text-red-500">{errors.subject}</p>}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message">{t('contact.form.fields.message.label')}</Label>
                    <Textarea
                      id="message"
                      placeholder={t('contact.form.fields.message.placeholder')}
                      className={`h-36 resize-none${errors.message ? ' border-red-400 focus-visible:ring-red-400' : ''}`}
                      value={fields.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                    />
                    {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
                  </div>
                  <div className="pt-2 text-center">
                    <Button
                      type="submit"
                      size="lg"
                      className="bg-brand text-white hover:bg-brand/90 px-12"
                    >
                      {t('contact.form.submit')}
                    </Button>
                  </div>
                </form>
              )}
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-neutral-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3168.639290621062!2d-122.08624618469247!3d37.421999879825215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sfr!2sbe!4v1514861541665"
                className="h-95 w-full border-0"
                allowFullScreen
                title={t('common.map')}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
