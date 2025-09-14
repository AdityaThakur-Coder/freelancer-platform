"use client"

import { useState, useMemo } from "react"
import { SearchIcon, MapPinIcon, BriefcaseIcon, ClockIcon, FilterIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import Link from "next/link"

// Mock job data
const mockJobs = [
  {
    id: 1,
    title: "Full Stack Developer",
    company: "TechCorp Inc.",
    location: "Remote",
    type: "Full-time",
    salary: "$80,000 - $120,000",
    salaryMin: 80000,
    salaryMax: 120000,
    description:
      "We're looking for a skilled full stack developer to join our growing team. Experience with React, Node.js, and PostgreSQL required.",
    skills: ["React", "Node.js", "PostgreSQL", "TypeScript"],
    postedAt: "2 days ago",
    postedDays: 2,
    applicants: 12,
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "Design Studio Pro",
    location: "New York, NY",
    type: "Contract",
    salary: "$60 - $80/hour",
    salaryMin: 60,
    salaryMax: 80,
    description:
      "Seeking a creative UI/UX designer for a 6-month project. Must have experience with Figma and user research.",
    skills: ["Figma", "User Research", "Prototyping", "Adobe Creative Suite"],
    postedAt: "1 day ago",
    postedDays: 1,
    applicants: 8,
  },
  {
    id: 3,
    title: "Mobile App Developer",
    company: "StartupXYZ",
    location: "San Francisco, CA",
    type: "Part-time",
    salary: "$70,000 - $90,000",
    salaryMin: 70000,
    salaryMax: 90000,
    description: "Join our startup as a mobile developer. Experience with React Native or Flutter preferred.",
    skills: ["React Native", "Flutter", "iOS", "Android"],
    postedAt: "3 days ago",
    postedDays: 3,
    applicants: 15,
  },
  {
    id: 4,
    title: "Content Writer",
    company: "Marketing Agency Plus",
    location: "Remote",
    type: "Freelance",
    salary: "$30 - $50/hour",
    salaryMin: 30,
    salaryMax: 50,
    description: "Looking for an experienced content writer to create engaging blog posts and marketing copy.",
    skills: ["Content Writing", "SEO", "Marketing", "Research"],
    postedAt: "1 week ago",
    postedDays: 7,
    applicants: 23,
  },
  {
    id: 5,
    title: "Data Scientist",
    company: "Analytics Corp",
    location: "Boston, MA",
    type: "Full-time",
    salary: "$100,000 - $140,000",
    salaryMin: 100000,
    salaryMax: 140000,
    description: "Seeking a data scientist to work on machine learning projects and data analysis.",
    skills: ["Python", "Machine Learning", "SQL", "Statistics"],
    postedAt: "4 days ago",
    postedDays: 4,
    applicants: 7,
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "CloudTech Solutions",
    location: "Remote",
    type: "Full-time",
    salary: "$90,000 - $130,000",
    salaryMin: 90000,
    salaryMax: 130000,
    description: "Join our team as a DevOps engineer. Experience with AWS, Docker, and Kubernetes required.",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    postedAt: "5 days ago",
    postedDays: 5,
    applicants: 9,
  },
  {
    id: 7,
    title: "Frontend Developer",
    company: "WebCorp",
    location: "Austin, TX",
    type: "Contract",
    salary: "$70 - $90/hour",
    salaryMin: 70,
    salaryMax: 90,
    description: "Looking for a frontend developer with strong React and TypeScript skills.",
    skills: ["React", "TypeScript", "CSS", "JavaScript"],
    postedAt: "6 days ago",
    postedDays: 6,
    applicants: 14,
  },
  {
    id: 8,
    title: "Product Manager",
    company: "InnovateTech",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$110,000 - $150,000",
    salaryMin: 110000,
    salaryMax: 150000,
    description: "Seeking an experienced product manager to lead our product development initiatives.",
    skills: ["Product Management", "Agile", "Analytics", "Strategy"],
    postedAt: "1 day ago",
    postedDays: 1,
    applicants: 5,
  },
]

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [jobTypeFilters, setJobTypeFilters] = useState<string[]>([])
  const [skillFilters, setSkillFilters] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("newest")
  const [showFilters, setShowFilters] = useState(false)

  // Extract unique values for filters
  const jobTypes = Array.from(new Set(mockJobs.map((job) => job.type)))
  const allSkills = Array.from(new Set(mockJobs.flatMap((job) => job.skills)))

  // Filter and sort jobs
  const filteredJobs = useMemo(() => {
    const filtered = mockJobs.filter((job) => {
      // Search term filter
      const matchesSearch =
        searchTerm === "" ||
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills.some((skill) => skill.toLowerCase().includes(searchTerm.toLowerCase()))

      // Location filter
      const matchesLocation = locationFilter === "" || job.location.toLowerCase().includes(locationFilter.toLowerCase())

      // Job type filter
      const matchesJobType = jobTypeFilters.length === 0 || jobTypeFilters.includes(job.type)

      // Skills filter
      const matchesSkills = skillFilters.length === 0 || skillFilters.some((skill) => job.skills.includes(skill))

      return matchesSearch && matchesLocation && matchesJobType && matchesSkills
    })

    // Sort jobs
    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => a.postedDays - b.postedDays)
        break
      case "oldest":
        filtered.sort((a, b) => b.postedDays - a.postedDays)
        break
      case "salary-high":
        filtered.sort((a, b) => b.salaryMax - a.salaryMax)
        break
      case "salary-low":
        filtered.sort((a, b) => a.salaryMin - b.salaryMin)
        break
      case "applicants":
        filtered.sort((a, b) => a.applicants - b.applicants)
        break
      default:
        break
    }

    return filtered
  }, [searchTerm, locationFilter, jobTypeFilters, skillFilters, sortBy])

  const handleJobTypeChange = (jobType: string, checked: boolean) => {
    if (checked) {
      setJobTypeFilters([...jobTypeFilters, jobType])
    } else {
      setJobTypeFilters(jobTypeFilters.filter((type) => type !== jobType))
    }
  }

  const handleSkillChange = (skill: string, checked: boolean) => {
    if (checked) {
      setSkillFilters([...skillFilters, skill])
    } else {
      setSkillFilters(skillFilters.filter((s) => s !== skill))
    }
  }

  const clearAllFilters = () => {
    setSearchTerm("")
    setLocationFilter("")
    setJobTypeFilters([])
    setSkillFilters([])
    setSortBy("newest")
  }

  const activeFiltersCount =
    jobTypeFilters.length + skillFilters.length + (searchTerm ? 1 : 0) + (locationFilter ? 1 : 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BriefcaseIcon className="h-8 w-8 text-accent" />
              <h1 className="text-2xl font-bold text-foreground">FreelanceMatch</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" asChild>
                <Link href="/auth/signin">Sign In</Link>
              </Button>
              <Button asChild className="bg-accent hover:bg-accent/90">
                <Link href="/post-job">Post a Job</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">
              Find Your Perfect Freelance Opportunity
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Connect with top companies and discover freelance jobs that match your skills and location preferences.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 p-6 bg-background rounded-lg border border-border shadow-sm">
              <div className="flex-1">
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search for jobs, skills, or companies..."
                    className="pl-10 h-12"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Location (e.g., Remote, New York)"
                    className="pl-10 h-12"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                  />
                </div>
              </div>
              <Button onClick={() => setShowFilters(!showFilters)} variant="outline" className="h-12 px-4 relative">
                <FilterIcon className="h-4 w-4 mr-2" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Panel */}
      {showFilters && (
        <section className="bg-muted border-b border-border">
          <div className="container mx-auto px-4 py-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Filter Jobs</h3>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                    Clear All
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                    <XIcon className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Job Type Filter */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Job Type</Label>
                  <div className="space-y-2">
                    {jobTypes.map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox
                          id={`type-${type}`}
                          checked={jobTypeFilters.includes(type)}
                          onCheckedChange={(checked) => handleJobTypeChange(type, checked as boolean)}
                        />
                        <Label htmlFor={`type-${type}`} className="text-sm">
                          {type}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Filter */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Skills</Label>
                  <Collapsible>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {allSkills.slice(0, 8).map((skill) => (
                        <div key={skill} className="flex items-center space-x-2">
                          <Checkbox
                            id={`skill-${skill}`}
                            checked={skillFilters.includes(skill)}
                            onCheckedChange={(checked) => handleSkillChange(skill, checked as boolean)}
                          />
                          <Label htmlFor={`skill-${skill}`} className="text-sm">
                            {skill}
                          </Label>
                        </div>
                      ))}
                    </div>
                    {allSkills.length > 8 && (
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm" className="mt-2">
                          Show more skills
                        </Button>
                      </CollapsibleTrigger>
                    )}
                    <CollapsibleContent>
                      <div className="space-y-2 mt-2">
                        {allSkills.slice(8).map((skill) => (
                          <div key={skill} className="flex items-center space-x-2">
                            <Checkbox
                              id={`skill-${skill}`}
                              checked={skillFilters.includes(skill)}
                              onCheckedChange={(checked) => handleSkillChange(skill, checked as boolean)}
                            />
                            <Label htmlFor={`skill-${skill}`} className="text-sm">
                              {skill}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>

                {/* Sort Options */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Sort By</Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="oldest">Oldest First</SelectItem>
                      <SelectItem value="salary-high">Highest Salary</SelectItem>
                      <SelectItem value="salary-low">Lowest Salary</SelectItem>
                      <SelectItem value="applicants">Fewest Applicants</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Job Listings */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold text-foreground">
            {searchTerm || locationFilter || activeFiltersCount > 0 ? "Search Results" : "Latest Job Opportunities"}
          </h3>
          <p className="text-muted-foreground">{filteredJobs.length} jobs found</p>
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {searchTerm && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Search: {searchTerm}
                  <button onClick={() => setSearchTerm("")} className="ml-1 hover:text-destructive">
                    <XIcon className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {locationFilter && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Location: {locationFilter}
                  <button onClick={() => setLocationFilter("")} className="ml-1 hover:text-destructive">
                    <XIcon className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {jobTypeFilters.map((type) => (
                <Badge key={type} variant="secondary" className="flex items-center gap-1">
                  {type}
                  <button
                    onClick={() => setJobTypeFilters(jobTypeFilters.filter((t) => t !== type))}
                    className="ml-1 hover:text-destructive"
                  >
                    <XIcon className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              {skillFilters.map((skill) => (
                <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                  {skill}
                  <button
                    onClick={() => setSkillFilters(skillFilters.filter((s) => s !== skill))}
                    className="ml-1 hover:text-destructive"
                  >
                    <XIcon className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        )}

        {filteredJobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">No jobs found matching your criteria.</p>
            <Button onClick={clearAllFilters} variant="outline">
              Clear all filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-xl text-foreground hover:text-accent cursor-pointer">
                        {job.title}
                      </CardTitle>
                      <CardDescription className="text-base">
                        <span className="font-medium text-card-foreground">{job.company}</span>
                        <span className="mx-2">•</span>
                        <span className="inline-flex items-center">
                          <MapPinIcon className="h-4 w-4 mr-1" />
                          {job.location}
                        </span>
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className="mb-2">
                        {job.type}
                      </Badge>
                      <p className="text-sm font-semibold text-accent">{job.salary}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{job.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <ClockIcon className="h-4 w-4 mr-1" />
                      <span>Posted {job.postedAt}</span>
                      <span className="mx-2">•</span>
                      <span>{job.applicants} applicants</span>
                    </div>
                    <Button className="bg-accent hover:bg-accent/90">Apply Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Load More */}
        {filteredJobs.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              Load More Jobs
            </Button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2025 FreelanceMatch. Built with Next.js and Tailwind CSS.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
