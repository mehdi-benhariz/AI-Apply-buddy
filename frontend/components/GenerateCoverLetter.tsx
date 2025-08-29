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
import { generateCoverLetter } from "@/lib/api/GenericAPI";

export const GenerateCoverLetter = () => {
  const [companyName, setCompanyName] = useState("");
  const [companyUrl, setCompanyUrl] = useState("");
  const [generatedCoverLetter, setGeneratedCoverLetter] = useState("");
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
      let coverLetterTemplate = "";

      if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        coverLetterTemplate = settings.coverLetterTemplate || "";
      }

      let generatedContent;
      if (coverLetterTemplate) {
        generatedContent = coverLetterTemplate
          .replace(/{companyName}/g, companyName)
          .replace(/{companyUrl}/g, companyUrl);
      } else {
        toast("No cover letter template found. Please set one in settings.");
        return;
      }

      const data = {
        template: coverLetterTemplate,
        companyName: companyName,
        companyUrl: companyUrl,
      };
      const res = await generateCoverLetter(data);

      setGeneratedCoverLetter(res.data);

      toast("Cover letter generated successfully!");
    } catch (error) {
      toast("Failed to generate cover letter. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCoverLetter);
      toast("Cover letter copied to clipboard!");
    } catch (error) {
      toast("Failed to copy to clipboard.");
    }
  };

  const handleSave = () => {
    const savedEmails = JSON.parse(localStorage.getItem("savedEmails") || "[]");
    const newCoverLetter = {
      id: Date.now(),
      type: "coverletter",
      companyName,
      companyUrl,
      content: generatedCoverLetter,
      createdAt: new Date().toISOString(),
      status: "draft",
    };
    savedEmails.push(newCoverLetter);
    localStorage.setItem("savedEmails", JSON.stringify(savedEmails));

    toast("Cover letter saved successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Generate Personalized Cover Letter
        </h1>
        <p className="text-gray-600">
          Create customized cover letters for your job applications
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
                "Generate Cover Letter"
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Generated Cover Letter</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={generatedCoverLetter}
              onChange={(e) => setGeneratedCoverLetter(e.target.value)}
              placeholder="Your generated cover letter will appear here..."
              className="min-h-[400px] resize-none"
              readOnly={!generatedCoverLetter}
            />
            {generatedCoverLetter && (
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
        emailContent={generatedCoverLetter}
        companyName={companyName}
      />
    </div>
  );
};
