"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function HRSettingsPage() {
  return (
    <SuitePageLayout
      title="Settings"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <Button className="bg-white text-black hover:bg-gray-200">
          Save Changes
        </Button>
      }
    >
      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-white/5 border border-white/10">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="access">Access Control</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <div className="mt-6 max-w-2xl">
          <TabsContent value="general" className="space-y-6">
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">Auto-Send Offer Letters</Label>
                  <p className="text-sm text-muted-foreground">Automatically email candidates when offer is approved.</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">Anonymize Candidates</Label>
                  <p className="text-sm text-muted-foreground">Hide names and photos in initial review stage to reduce bias.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">Interview Recording</Label>
                  <p className="text-sm text-muted-foreground">Automatically record and transcribe interviews.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-6">
            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <p>Metrics configuration coming soon.</p>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </SuitePageLayout>
  )
}