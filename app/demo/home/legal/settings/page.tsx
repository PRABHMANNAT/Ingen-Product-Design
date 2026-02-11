"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LegalSettingsPage() {
  return (
    <SuitePageLayout
      title="Settings"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <Button className="bg-white text-black hover:bg-gray-200">
          Save Changes
        </Button>
      }
    >
      <Tabs defaultValue="compliance" className="w-full">
        <TabsList className="bg-white/5 border border-white/10">
          <TabsTrigger value="compliance">Compliance Automation</TabsTrigger>
          <TabsTrigger value="billing">Billing & Retainers</TabsTrigger>
          <TabsTrigger value="access">Outside Counsel</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        <div className="mt-6 max-w-2xl">
          <TabsContent value="compliance" className="space-y-6">
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">Continuous Monitoring</Label>
                  <p className="text-sm text-muted-foreground">Automatically scan for SOC2 control failures daily.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">GDPR Auto-DSR</Label>
                  <p className="text-sm text-muted-foreground">Automatically process data deletion requests via API.</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">Vendor Risk Scan</Label>
                  <p className="text-sm text-muted-foreground">Scanning new vendors for security compliance before approval.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <p>Billing configuration coming soon.</p>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </SuitePageLayout>
  )
}