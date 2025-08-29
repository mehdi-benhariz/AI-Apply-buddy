"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { EmailModal } from "@/components/EmailModal";
import axios from "axios";
import { generateEmail } from "@/lib/api/GenericAPI";

export const GenerateEmail = () => {
  const [companyName, setCompanyName] = useState("");
  const [companyUrl, setCompanyUrl] = useState("");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  const handleGenerate = async () => {
    if (!companyName || !companyUrl) {
      toast("Please fill in both company name and URL.");
      return;
    }

    setIsLoading(true);
    try {
      const savedSettings = localStorage.getItem("appSettings");
      let emailTemplate = "";

      if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        emailTemplate = settings.emailTemplate || "";
      }

      let template;
      if (emailTemplate) {
        template = emailTemplate
          .replace(/{companyName}/g, companyName)
          .replace(/{companyUrl}/g, companyUrl);
      } else {
        toast("No email template found. Please set one in settings.");
        return;
      }

      const data = {
        template: template,
        companyName: companyName,
        companyUrl: companyUrl,
      };
      const res = await generateEmail(data);

      setGeneratedEmail(res.data);
      toast("Email generated successfully!");
    } catch (error) {
      toast("Failed to generate email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedEmail);
      toast("Email copied to clipboard!");
    } catch (error) {
      toast("Failed to copy to clipboard.");
    }
  };

  const handleSave = () => {
    // Simulate saving to local storage or backend
    const savedEmails = JSON.parse(localStorage.getItem("savedEmails") || "[]");
    const newEmail = {
      id: Date.now(),
      type: "email",
      companyName,
      companyUrl,
      content: generatedEmail,
      createdAt: new Date().toISOString(),
      status: "draft",
    };
    savedEmails.push(newEmail);
    localStorage.setItem("savedEmails", JSON.stringify(savedEmails));

    toast("Email saved successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Generate Personalized Email
        </h1>
        <p className="text-gray-600">
          Create customized emails for your job applications
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Enter company name"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="companyUrl">Company URL</Label>
              <Input
                id="companyUrl"
                value={companyUrl}
                onChange={(e) => setCompanyUrl(e.target.value)}
                placeholder="https://company.com"
                className="mt-1"
              />
            </div>
            <Button
              onClick={handleGenerate}
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Email"
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Generated Email</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={generatedEmail}
              onChange={(e) => setGeneratedEmail(e.target.value)}
              placeholder="Your generated email will appear here..."
              className="min-h-[300px] resize-none"
              readOnly={!generatedEmail}
            />
            {generatedEmail && (
              <div className="flex gap-2 mt-4">
                <Button onClick={handleCopy} variant="outline" size="sm">
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button
                  onClick={() => setShowEmailModal(true)}
                  variant="outline"
                  size="sm"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send
                </Button>
                <Button onClick={handleSave} variant="outline" size="sm">
                  Save
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <EmailModal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        emailContent={generatedEmail}
        companyName={companyName}
      />
    </div>
  );
};
