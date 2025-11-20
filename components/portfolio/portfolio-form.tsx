'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Github, LinkIcon, FileText, Briefcase, Upload, X } from 'lucide-react'

interface PortfolioFormProps {
  onSubmit: () => void
}

type FormType = 'github' | 'project' | 'certification' | 'experience'

export function PortfolioForm({ onSubmit }: PortfolioFormProps) {
  const [formType, setFormType] = useState<FormType | null>(null)

  if (!formType) {
    return (
      <Card className="card-soft p-8">
        <h3 className="font-semibold mb-6">What would you like to add?</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              type: 'github' as FormType,
              icon: Github,
              title: 'GitHub Repository',
              description: 'Link to your GitHub repo to showcase code',
            },
            {
              type: 'project' as FormType,
              icon: LinkIcon,
              title: 'Project URL',
              description: 'Add a deployed project or portfolio link',
            },
            {
              type: 'certification' as FormType,
              icon: FileText,
              title: 'Certification',
              description: 'Upload a certificate or credential PDF',
            },
            {
              type: 'experience' as FormType,
              icon: Briefcase,
              title: 'Work Experience',
              description: 'Add verified work experience',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.type}
                onClick={() => setFormType(item.type)}
                className="p-4 rounded-lg border-2 border-border hover:border-primary/50 hover:bg-muted/30 transition-colors text-left"
              >
                <div className="flex items-start gap-3">
                  <Icon className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold text-sm">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </Card>
    )
  }

  return (
    <Card className="card-soft p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold">Add {formType === 'github' ? 'GitHub Repository' : formType === 'project' ? 'Project URL' : formType === 'certification' ? 'Certification' : 'Work Experience'}</h3>
        <button
          onClick={() => setFormType(null)}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form className="space-y-4" onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}>
        {formType === 'github' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-2">GitHub URL</label>
              <Input
                placeholder="https://github.com/username/repo"
                type="url"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Repository Description</label>
              <textarea
                className="w-full p-3 rounded-lg border border-border focus:border-primary focus:outline-none text-sm"
                rows={3}
                placeholder="Describe your contribution and what skills this demonstrates"
              />
            </div>
          </>
        )}

        {formType === 'project' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-2">Project URL</label>
              <Input
                placeholder="https://example.com"
                type="url"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Project Title</label>
              <Input placeholder="My Awesome Project" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Technologies Used</label>
              <Input placeholder="React, Node.js, MongoDB" />
            </div>
          </>
        )}

        {formType === 'certification' && (
          <>
            <div className="p-6 border-2 border-dashed border-border rounded-lg text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm font-medium">Upload PDF Certificate</p>
              <p className="text-xs text-muted-foreground mt-1">
                Drag and drop or click to select
              </p>
              <input type="file" accept=".pdf" className="hidden" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Certificate Title</label>
              <Input placeholder="AWS Certified Solutions Architect" />
            </div>
          </>
        )}

        {formType === 'experience' && (
          <>
            <div>
              <label className="block text-sm font-medium mb-2">Company Name</label>
              <Input placeholder="Tech Company Inc" />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Position</label>
                <Input placeholder="Senior Developer" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Duration</label>
                <Input placeholder="2021 - 2024" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Work Email (for verification)</label>
              <Input type="email" placeholder="name@company.com" />
              <p className="text-xs text-muted-foreground mt-1">
                We'll send a verification email to confirm your employment
              </p>
            </div>
          </>
        )}

        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setFormType(null)}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button type="submit" className="flex-1">
            Add to Portfolio
          </Button>
        </div>
      </form>
    </Card>
  )
}
