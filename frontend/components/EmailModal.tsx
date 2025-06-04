'use client';
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner"


interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  emailContent: string;
  companyName: string;
}

export const EmailModal = ({ isOpen, onClose, emailContent, companyName }: EmailModalProps) => {
  const [toEmail, setToEmail] = useState("");
  const [subject, setSubject] = useState(`Application for position at ${companyName}`);
  const [message, setMessage] = useState(emailContent);
  const [isSending, setIsSending] = useState(false);
  

  const handleSend = async () => {
    if (!toEmail || !subject || !message) {
      toast("Please fill in all fields.");
      return;
    }

    setIsSending(true);
    try {
      // Simulate sending email - replace with your actual backend endpoint
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast(`Email sent successfully to ${toEmail}`);
      
      // Update the saved item status to 'sent'
      const savedEmails = JSON.parse(localStorage.getItem('savedEmails') || '[]');
      const updatedEmails = savedEmails.map((item: any) => 
        item.companyName === companyName ? { ...item, status: 'sent' } : item
      );
      localStorage.setItem('savedEmails', JSON.stringify(updatedEmails));
      
      onClose();
    } catch (error) {
      toast("Failed to send email. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Send Email</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="toEmail">To</Label>
            <Input
              id="toEmail"
              type="email"
              value={toEmail}
              onChange={(e) => setToEmail(e.target.value)}
              placeholder="recipient@company.com"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-[300px] mt-1"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSend} disabled={isSending}>
              {isSending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Email
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};