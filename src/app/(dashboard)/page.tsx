import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Shield, FileText, Users, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[10px] font-light text-gray-500 uppercase tracking-widest">
          Dashboard
        </h1>
        <p className="text-xl font-light text-gray-900 mt-1">
          Governance Overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                  Assessments
                </p>
                <p className="text-2xl font-light text-gray-900 mt-1">3</p>
              </div>
              <div className="w-10 h-10 bg-accent/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                  Documents
                </p>
                <p className="text-2xl font-light text-gray-900 mt-1">12</p>
              </div>
              <div className="w-10 h-10 bg-blue-50 flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                  Team Members
                </p>
                <p className="text-2xl font-light text-gray-900 mt-1">5</p>
              </div>
              <div className="w-10 h-10 bg-purple-50 flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] text-gray-400 uppercase tracking-wider">
                  Maturity Score
                </p>
                <p className="text-2xl font-light text-accent mt-1">3.2</p>
              </div>
              <div className="w-10 h-10 bg-accent/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Assessments */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Assessments</CardTitle>
          <Badge variant="active">In Progress</Badge>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Q4 2024 DAMA Assessment
                </p>
                <p className="text-[9px] text-gray-400 mt-1">
                  Started Dec 15, 2024
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-gray-600">5 of 8 dimensions</p>
                  <Progress value={62.5} className="w-32 mt-1" />
                </div>
                <Badge variant="active">In Progress</Badge>
              </div>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Q3 2024 Quick Check
                </p>
                <p className="text-[9px] text-gray-400 mt-1">
                  Completed Oct 30, 2024
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-gray-600">Score: 2.8</p>
                </div>
                <Badge variant="complete">Completed</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dimension Overview */}
      <Card>
        <CardHeader>
          <CardTitle>DAMA Dimension Scores</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            {[
              { name: 'Data Governance', score: 3.5, variant: 'governance' as const },
              { name: 'Data Quality', score: 2.8, variant: 'quality' as const },
              { name: 'Data Architecture', score: 3.2, variant: 'architecture' as const },
              { name: 'Metadata Management', score: 2.5, variant: 'metadata' as const },
              { name: 'Data Security', score: 4.0, variant: 'security' as const },
              { name: 'Master Data', score: 3.0, variant: 'master' as const },
              { name: 'Data Storage', score: 3.5, variant: 'storage' as const },
              { name: 'Data Integration', score: 2.8, variant: 'integration' as const },
            ].map((dimension) => (
              <div key={dimension.name} className="p-3 border border-gray-200">
                <Badge variant={dimension.variant} className="mb-2">
                  {dimension.name}
                </Badge>
                <p className="text-xl font-light text-gray-900">
                  {dimension.score}
                </p>
                <Progress
                  value={(dimension.score / 5) * 100}
                  className="mt-2"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
