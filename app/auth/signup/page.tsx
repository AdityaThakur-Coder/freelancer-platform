"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeftIcon, BriefcaseIcon, EyeIcon, EyeOffIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [freelancerData, setFreelancerData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    skills: "",
    bio: "",
  })
  const [employerData, setEmployerData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    company: "",
    jobTitle: "",
    companySize: "",
  })

  const handleFreelancerChange = (field: string, value: string) => {
    setFreelancerData((prev) => ({ ...prev, [field]: value }))
  }

  const handleEmployerChange = (field: string, value: string) => {
    setEmployerData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFreelancerSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (freelancerData.password !== freelancerData.confirmPassword) {
      alert("Passwords don't match!")
      return
    }
    console.log("Freelancer signup:", freelancerData)
    alert("Freelancer account created! (This is a demo)")
  }

  const handleEmployerSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (employerData.password !== employerData.confirmPassword) {
      alert("Passwords don't match!")
      return
    }
    console.log("Employer signup:", employerData)
    alert("Employer account created! (This is a demo)")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-4 hover:text-accent transition-colors">
              <ArrowLeftIcon className="h-5 w-5" />
              <div className="flex items-center space-x-2">
                <BriefcaseIcon className="h-8 w-8 text-accent" />
                <h1 className="text-2xl font-bold text-foreground">FreelanceMatch</h1>
              </div>
            </Link>
            <div className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/auth/signin" className="text-accent hover:underline">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Join FreelanceMatch</h2>
            <p className="text-muted-foreground">Create your account and start connecting</p>
          </div>

          <Tabs defaultValue="freelancer" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="freelancer">Freelancer</TabsTrigger>
              <TabsTrigger value="employer">Employer</TabsTrigger>
            </TabsList>

            <TabsContent value="freelancer">
              <Card>
                <CardHeader>
                  <CardTitle>Sign up as Freelancer</CardTitle>
                  <CardDescription>Find amazing projects and grow your freelance career</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleFreelancerSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="freelancer-firstName">First Name</Label>
                        <Input
                          id="freelancer-firstName"
                          placeholder="John"
                          value={freelancerData.firstName}
                          onChange={(e) => handleFreelancerChange("firstName", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="freelancer-lastName">Last Name</Label>
                        <Input
                          id="freelancer-lastName"
                          placeholder="Doe"
                          value={freelancerData.lastName}
                          onChange={(e) => handleFreelancerChange("lastName", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="freelancer-email">Email</Label>
                      <Input
                        id="freelancer-email"
                        type="email"
                        placeholder="john@example.com"
                        value={freelancerData.email}
                        onChange={(e) => handleFreelancerChange("email", e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="freelancer-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="freelancer-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a strong password"
                          value={freelancerData.password}
                          onChange={(e) => handleFreelancerChange("password", e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="freelancer-confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Input
                          id="freelancer-confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          value={freelancerData.confirmPassword}
                          onChange={(e) => handleFreelancerChange("confirmPassword", e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showConfirmPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="freelancer-skills">Skills (comma-separated)</Label>
                      <Input
                        id="freelancer-skills"
                        placeholder="React, Node.js, Python, Design"
                        value={freelancerData.skills}
                        onChange={(e) => handleFreelancerChange("skills", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="freelancer-bio">Bio (optional)</Label>
                      <Textarea
                        id="freelancer-bio"
                        placeholder="Tell us about yourself and your experience..."
                        className="min-h-20 leading-relaxed"
                        value={freelancerData.bio}
                        onChange={(e) => handleFreelancerChange("bio", e.target.value)}
                      />
                    </div>

                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                      Create Freelancer Account
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="employer">
              <Card>
                <CardHeader>
                  <CardTitle>Sign up as Employer</CardTitle>
                  <CardDescription>Post jobs and find talented freelancers for your projects</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleEmployerSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="employer-firstName">First Name</Label>
                        <Input
                          id="employer-firstName"
                          placeholder="Jane"
                          value={employerData.firstName}
                          onChange={(e) => handleEmployerChange("firstName", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="employer-lastName">Last Name</Label>
                        <Input
                          id="employer-lastName"
                          placeholder="Smith"
                          value={employerData.lastName}
                          onChange={(e) => handleEmployerChange("lastName", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="employer-email">Work Email</Label>
                      <Input
                        id="employer-email"
                        type="email"
                        placeholder="jane@company.com"
                        value={employerData.email}
                        onChange={(e) => handleEmployerChange("email", e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="employer-company">Company Name</Label>
                      <Input
                        id="employer-company"
                        placeholder="TechCorp Inc."
                        value={employerData.company}
                        onChange={(e) => handleEmployerChange("company", e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="employer-jobTitle">Job Title</Label>
                      <Input
                        id="employer-jobTitle"
                        placeholder="Hiring Manager"
                        value={employerData.jobTitle}
                        onChange={(e) => handleEmployerChange("jobTitle", e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="employer-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="employer-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a strong password"
                          value={employerData.password}
                          onChange={(e) => handleEmployerChange("password", e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="employer-confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Input
                          id="employer-confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          value={employerData.confirmPassword}
                          onChange={(e) => handleEmployerChange("confirmPassword", e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showConfirmPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                      Create Employer Account
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              By signing up, you agree to our{" "}
              <Link href="/terms" className="text-accent hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-accent hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
