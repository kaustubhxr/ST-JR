import { useState } from 'react'
import { ArrowRight, CheckCircle2, CircleAlert, Send } from 'lucide-react'
import { classLevels } from '../data/schoolData'
import { submitAdmissionEnquiry } from '../services/enquiryService'

const emptyForm = {
  guardianName: '', studentName: '', dob: '', gender: '', classApplyingFor: '', phone: '', email: '',
  currentSchool: '', address: '', message: '', consent: false,
}
const TODAY = new Date().toISOString().slice(0, 10)

function validate(values) {
  const next = {}
  if (!values.guardianName.trim()) next.guardianName = 'Enter the parent or guardian name.'
  if (!values.studentName.trim()) next.studentName = 'Enter the student name.'
  if (!values.dob) next.dob = 'Choose the student’s date of birth.'
  else if (new Date(`${values.dob}T00:00:00`) > new Date()) next.dob = 'Date of birth cannot be in the future.'
  if (!values.gender) next.gender = 'Choose an option.'
  if (!values.classApplyingFor) next.classApplyingFor = 'Choose a class.'
  const digits = values.phone.replace(/\D/g, '')
  if (!digits) next.phone = 'Enter a contact number.'
  else if (digits.length < 8 || digits.length > 15) next.phone = 'Enter a valid number with 8–15 digits.'
  if (!values.email.trim()) next.email = 'Enter an email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Enter a valid email address.'
  if (!values.address.trim()) next.address = 'Enter a residential address.'
  if (!values.consent) next.consent = 'Please agree to be contacted about admission information.'
  return next
}

export default function AdmissionForm() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const update = (event) => {
    const { name, value, checked, type } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (busy || submitted) return
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus()
      return
    }
    setBusy(true)
    try {
      const result = await submitAdmissionEnquiry(values)
      setSubmitted(true)
      setErrors(result.delivered ? {} : { form: 'Demonstration mode: your details were checked in this browser and were not sent to the school. An enquiry service must be connected before submissions can be delivered.' })
    } catch {
      setErrors({ form: 'The enquiry could not be processed. Please try again later or contact the school directly.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="admission-form" onSubmit={handleSubmit} noValidate>
      <div className="form-heading"><div><span className="eyebrow"><i /> Admission enquiry</span><h2>Tell us a little about your child.</h2></div><span className="form-step">01 <i /> 01</span></div>
      {submitted ? (
        <div className="form-result" role="status">
          <CheckCircle2 size={28} />
          <div><h3>Thank you for your interest.</h3><p>{errors.form}</p><button type="button" className="text-button" onClick={() => { setSubmitted(false); setErrors({}); }}>Edit enquiry <ArrowRight size={15} /></button></div>
        </div>
      ) : (
        <>
          <div className="form-grid">
            <Field id="guardianName" label="Parent / Guardian name" required error={errors.guardianName}><input id="guardianName" name="guardianName" value={values.guardianName} onChange={update} autoComplete="name" placeholder="Your full name" aria-invalid={Boolean(errors.guardianName)} /></Field>
            <Field id="studentName" label="Student name" required error={errors.studentName}><input id="studentName" name="studentName" value={values.studentName} onChange={update} placeholder="Student’s full name" aria-invalid={Boolean(errors.studentName)} /></Field>
            <Field id="dob" label="Student date of birth" required error={errors.dob}><input id="dob" name="dob" type="date" value={values.dob} onChange={update} max={TODAY} aria-invalid={Boolean(errors.dob)} /></Field>
            <Field id="gender" label="Gender" required error={errors.gender}><select id="gender" name="gender" value={values.gender} onChange={update} aria-invalid={Boolean(errors.gender)}><option value="">Select an option</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></Field>
            <Field id="classApplyingFor" label="Class applying for" required error={errors.classApplyingFor}><select id="classApplyingFor" name="classApplyingFor" value={values.classApplyingFor} onChange={update} aria-invalid={Boolean(errors.classApplyingFor)}><option value="">Select a class</option>{classLevels.map((level) => <option key={level}>{level}</option>)}</select></Field>
            <Field id="phone" label="Parent contact number" required error={errors.phone}><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={update} placeholder="Include country code if needed" aria-invalid={Boolean(errors.phone)} /></Field>
            <Field id="email" label="Email address" required error={errors.email}><input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={update} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} /></Field>
            <Field id="currentSchool" label="Current school" optional><input id="currentSchool" name="currentSchool" value={values.currentSchool} onChange={update} placeholder="If applicable" /></Field>
            <Field id="address" label="Residential address" required wide error={errors.address}><textarea id="address" name="address" value={values.address} onChange={update} rows="2" placeholder="House, area, city" aria-invalid={Boolean(errors.address)} /></Field>
            <Field id="message" label="Additional message" optional wide><textarea id="message" name="message" value={values.message} onChange={update} rows="3" placeholder="Anything you would like us to know?" /></Field>
          </div>
          <label className={`consent-check ${errors.consent ? 'consent-check--error' : ''}`}><input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={update} /><span>I agree to be contacted by the school regarding admission information.</span></label>
          {errors.consent && <p className="field-error"><CircleAlert size={14} />{errors.consent}</p>}
          {errors.form && <p className="form-notice" role="alert"><CircleAlert size={17} />{errors.form}</p>}
          <div className="form-submit-row"><p>Required fields are marked with <b>*</b>.<br />Demonstration form · submissions are not delivered.</p><button className="button button--nav button--submit" type="submit" disabled={busy}>{busy ? 'Checking…' : 'Submit enquiry'} {busy ? <span className="spinner" /> : <Send size={16} />}</button></div>
        </>
      )}
    </form>
  )
}

function Field({ id, label, required, optional, wide, error, children }) {
  return <div className={`form-field ${wide ? 'form-field--wide' : ''}`}><label htmlFor={id}>{label} {required && <b>*</b>} {optional && <span>Optional</span>}</label>{children}{error && <p className="field-error"><CircleAlert size={14} />{error}</p>}</div>
}
