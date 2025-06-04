import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash, Edit, Eye } from "lucide-react";
import { toast } from "sonner";

interface SavedItem {
  id: number;
  type: 'email' | 'coverletter';
  companyName: string;
  companyUrl: string;
  content: string;
  createdAt: string;
  status: 'draft' | 'sent' | 'seen';
}

export const TrackCompanies = () => {
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('savedEmails') || '[]');
    setSavedItems(items);
  }, []);

  const handleDelete = (id: number) => {
    const updatedItems = savedItems.filter(item => item.id !== id);
    setSavedItems(updatedItems);
    localStorage.setItem('savedEmails', JSON.stringify(updatedItems));
    toast("Item deleted successfully.");
  };

  const handleStatusChange = (id: number, newStatus: 'draft' | 'sent' | 'seen') => {
    const updatedItems = savedItems.map(item => 
      item.id === id ? { ...item, status: newStatus } : item
    );
    setSavedItems(updatedItems);
    localStorage.setItem('savedEmails', JSON.stringify(updatedItems));
    toast(`Status changed to ${newStatus}.`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'seen': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Companies</h1>
        <p className="text-gray-600">Monitor your email and cover letter applications</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generated Items ({savedItems.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {savedItems.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No items found. Generate some emails or cover letters to see them here.
            </div>
          ) : (
            <div className="space-y-4">
              {savedItems.map((item) => (
                <div key={item.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{item.companyName}</h3>
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                        <Badge variant="outline">
                          {item.type === 'email' ? 'Email' : 'Cover Letter'}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{item.companyUrl}</p>
                      <p className="text-gray-700 text-sm line-clamp-2">
                        {item.content.substring(0, 150)}...
                      </p>
                      <p className="text-gray-400 text-xs mt-2">
                        Created: {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleStatusChange(item.id, 'seen')}
                        disabled={item.status === 'seen'}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleStatusChange(item.id, 'sent')}
                        disabled={item.status === 'sent' || item.status === 'seen'}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};