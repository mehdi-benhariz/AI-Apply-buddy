'use client';
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Settings = () => {
  const [apiEndpoint, setApiEndpoint] = useState("https://api.yourbackend.com");
  const [apiKey, setApiKey] = useState("");
  const [emailTemplate, setEmailTemplate] = useState("");
  const [coverLetterTemplate, setCoverLetterTemplate] = useState("");

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('appSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setApiEndpoint(settings.apiEndpoint || "https://api.yourbackend.com");
      setApiKey(settings.apiKey || "");
      setEmailTemplate(settings.emailTemplate || "");
      setCoverLetterTemplate(settings.coverLetterTemplate || "");
    }
  }, []);

  const handleSave = () => {
    // Save settings to localStorage
    const settings = {
      apiEndpoint,
      apiKey,
      emailTemplate,
      coverLetterTemplate,
    };
    localStorage.setItem('appSettings', JSON.stringify(settings));
    toast('Settings saved successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Configure your application preferences</p>
      </div>

      <div className="space-y-6">
        {/* <Card>
          <CardHeader>
            <CardTitle>API Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="apiEndpoint">API Endpoint</Label>
              <Input
                id="apiEndpoint"
                value={apiEndpoint}
                onChange={(e) => setApiEndpoint(e.target.value)}
                placeholder="https://api.yourbackend.com"
                className="mt-1"
              />
            </div> 
            <div>
              <Label htmlFor="apiKey">API Key</Label>
              <Input
                id="apiKey"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your API key"
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card> */}

        <Card>
          <CardHeader>
            <CardTitle>Email Template</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={emailTemplate}
              onChange={(e) => setEmailTemplate(e.target.value)}
              placeholder="Enter your default email template. Use {companyName} and {companyUrl} as placeholders..."
              className="min-h-[150px]"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cover Letter Template</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={coverLetterTemplate}
              onChange={(e) => setCoverLetterTemplate(e.target.value)}
              placeholder="Enter your default cover letter template. Use {companyName} and {companyUrl} as placeholders..."
              className="min-h-[150px]"
            />
          </CardContent>
        </Card>

        <Button onClick={handleSave} className="w-full">
          Save Settings
        </Button>
      </div>
    </div>
  );
};