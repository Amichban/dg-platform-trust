'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Check, ChevronRight, Building2, Shield, FileUp } from 'lucide-react'

const steps = [
  { id: 1, name: 'Company Profile', icon: Building2 },
  { id: 2, name: 'Regulatory Context', icon: Shield },
  { id: 3, name: 'Documents', icon: FileUp },
]

const industries = [
  'Financial Services',
  'Healthcare',
  'Technology',
  'Manufacturing',
  'Retail',
  'Government',
  'Other',
]

const companySizes = [
  { value: 'startup', label: 'Startup (1-50)' },
  { value: 'sme', label: 'SME (51-250)' },
  { value: 'enterprise', label: 'Enterprise (251-1000)' },
  { value: 'large_enterprise', label: 'Large Enterprise (1000+)' },
]

const regulatoryFrameworks = [
  { value: 'gdpr', label: 'GDPR', description: 'General Data Protection Regulation' },
  { value: 'hipaa', label: 'HIPAA', description: 'Health Insurance Portability' },
  { value: 'sox', label: 'SOX', description: 'Sarbanes-Oxley Act' },
  { value: 'pci_dss', label: 'PCI-DSS', description: 'Payment Card Industry' },
  { value: 'ccpa', label: 'CCPA', description: 'California Consumer Privacy' },
  { value: 'iso27001', label: 'ISO 27001', description: 'Information Security' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = React.useState(1)
  const [formData, setFormData] = React.useState({
    companyName: '',
    industry: '',
    size: '',
    region: '',
    frameworks: [] as string[],
    targetMaturity: 3,
  })

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      router.push('/dashboard')
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const toggleFramework = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      frameworks: prev.frameworks.includes(value)
        ? prev.frameworks.filter((f) => f !== value)
        : [...prev.frameworks, value],
    }))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Header */}
      <div>
        <h1 className="text-[10px] font-light text-gray-500 uppercase tracking-widest">
          Onboarding
        </h1>
        <p className="text-xl font-light text-gray-900 mt-1">
          Set up your governance context
        </p>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-2">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div
              className={`flex items-center gap-2 px-3 py-2 ${
                step.id === currentStep
                  ? 'bg-black text-white'
                  : step.id < currentStep
                  ? 'bg-accent/10 text-accent'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {step.id < currentStep ? (
                <Check className="w-4 h-4" />
              ) : (
                <step.icon className="w-4 h-4" />
              )}
              <span className="text-[9px] uppercase tracking-wider font-medium">
                {step.name}
              </span>
            </div>
            {index < steps.length - 1 && (
              <ChevronRight className="w-4 h-4 text-gray-300" />
            )}
          </React.Fragment>
        ))}
      </div>

      <Progress value={(currentStep / 3) * 100} className="h-0.5" />

      {/* Step Content */}
      <Card>
        {currentStep === 1 && (
          <>
            <CardHeader>
              <CardTitle>Company Profile</CardTitle>
              <CardDescription>
                Tell us about your organization
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-light uppercase tracking-widest text-gray-600">
                  Company Name
                </label>
                <Input
                  value={formData.companyName}
                  onChange={(e) =>
                    setFormData({ ...formData, companyName: e.target.value })
                  }
                  placeholder="Acme Corporation"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-light uppercase tracking-widest text-gray-600">
                  Industry
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {industries.map((industry) => (
                    <button
                      key={industry}
                      onClick={() =>
                        setFormData({ ...formData, industry })
                      }
                      className={`px-3 py-2 text-[9px] uppercase tracking-wider font-medium border transition-colors ${
                        formData.industry === industry
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {industry}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-light uppercase tracking-widest text-gray-600">
                  Company Size
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {companySizes.map((size) => (
                    <button
                      key={size.value}
                      onClick={() =>
                        setFormData({ ...formData, size: size.value })
                      }
                      className={`px-3 py-2 text-left border transition-colors ${
                        formData.size === size.value
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className="text-[9px] uppercase tracking-wider font-medium">
                        {size.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-light uppercase tracking-widest text-gray-600">
                  Region
                </label>
                <Input
                  value={formData.region}
                  onChange={(e) =>
                    setFormData({ ...formData, region: e.target.value })
                  }
                  placeholder="e.g., North America, Europe, APAC"
                />
              </div>
            </CardContent>
          </>
        )}

        {currentStep === 2 && (
          <>
            <CardHeader>
              <CardTitle>Regulatory Context</CardTitle>
              <CardDescription>
                Select applicable regulatory frameworks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-light uppercase tracking-widest text-gray-600">
                  Regulatory Frameworks
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {regulatoryFrameworks.map((framework) => (
                    <button
                      key={framework.value}
                      onClick={() => toggleFramework(framework.value)}
                      className={`p-3 text-left border transition-colors ${
                        formData.frameworks.includes(framework.value)
                          ? 'bg-accent/10 border-accent text-accent'
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Badge variant={formData.frameworks.includes(framework.value) ? 'active' : 'default'}>
                          {framework.label}
                        </Badge>
                        {formData.frameworks.includes(framework.value) && (
                          <Check className="w-4 h-4" />
                        )}
                      </div>
                      <p className="text-[9px] text-gray-400 mt-1">
                        {framework.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-light uppercase tracking-widest text-gray-600">
                  Target Maturity Level (1-5)
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <button
                      key={level}
                      onClick={() =>
                        setFormData({ ...formData, targetMaturity: level })
                      }
                      className={`w-10 h-10 flex items-center justify-center text-sm font-medium border transition-colors ${
                        formData.targetMaturity === level
                          ? 'bg-accent text-white border-accent'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
                <p className="text-[9px] text-gray-400">
                  {formData.targetMaturity === 1 && 'Initial - Ad-hoc processes'}
                  {formData.targetMaturity === 2 && 'Developing - Basic processes'}
                  {formData.targetMaturity === 3 && 'Defined - Standardized processes'}
                  {formData.targetMaturity === 4 && 'Managed - Measured and controlled'}
                  {formData.targetMaturity === 5 && 'Optimized - Continuous improvement'}
                </p>
              </div>
            </CardContent>
          </>
        )}

        {currentStep === 3 && (
          <>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
              <CardDescription>
                Upload governance documents for analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-200 p-8 text-center">
                <FileUp className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Drag and drop files here, or click to browse
                </p>
                <p className="text-[9px] text-gray-400 mt-1">
                  Supports PDF, DOCX, XLSX (max 10MB each)
                </p>
                <Button variant="secondary" className="mt-4">
                  Browse Files
                </Button>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-light uppercase tracking-widest text-gray-600">
                  Document Categories
                </label>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-3 border border-gray-200">
                    <Badge variant="governance">Policies</Badge>
                    <p className="text-lg font-light text-gray-900 mt-2">0</p>
                  </div>
                  <div className="p-3 border border-gray-200">
                    <Badge variant="quality">Procedures</Badge>
                    <p className="text-lg font-light text-gray-900 mt-2">0</p>
                  </div>
                  <div className="p-3 border border-gray-200">
                    <Badge variant="architecture">Frameworks</Badge>
                    <p className="text-lg font-light text-gray-900 mt-2">0</p>
                  </div>
                </div>
              </div>

              <p className="text-[9px] text-gray-400 italic">
                You can skip this step and upload documents later.
              </p>
            </CardContent>
          </>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between p-4 border-t border-gray-100">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            Back
          </Button>
          <Button onClick={handleNext}>
            {currentStep === 3 ? 'Complete Setup' : 'Continue'}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
