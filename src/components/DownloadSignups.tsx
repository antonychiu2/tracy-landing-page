import { useState } from 'react';
import { Download } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function DownloadSignups() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState('');

  const convertToCSV = (data: any[]): string => {
    if (data.length === 0) return '';

    const headers = [
      'Email',
      'First Name',
      'Company Name',
      'Team Size',
      'Preferred IDE',
      'Status',
      'Referral Code',
      'Referred By',
      'Referral Count',
      'Email Sent',
      'Email Status',
      'Created At'
    ];

    const rows = data.map(signup => [
      signup.email || '',
      signup.first_name || '',
      signup.company_name || '',
      signup.team_size || '',
      signup.preferred_ide || '',
      signup.status || '',
      signup.referral_code || '',
      signup.referred_by || '',
      signup.referral_count || 0,
      signup.email_sent ? 'Yes' : 'No',
      signup.email_status || '',
      new Date(signup.created_at).toLocaleString()
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    return csvContent;
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    setError('');

    try {
      const { data, error: fetchError } = await supabase
        .from('beta_signups')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) {
        throw new Error(fetchError.message);
      }

      if (!data || data.length === 0) {
        setError('No signups found to download');
        setIsDownloading(false);
        return;
      }

      const csv = convertToCSV(data);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const timestamp = new Date().toISOString().split('T')[0];

      link.href = url;
      link.download = `beta-signups-${timestamp}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setIsDownloading(false);
    } catch (err) {
      console.error('Download error:', err);
      setError(err instanceof Error ? err.message : 'Failed to download signups');
      setIsDownloading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className="flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 disabled:bg-gray-600 text-white font-semibold rounded-lg shadow-lg transition-colors duration-200"
      >
        <Download size={20} />
        {isDownloading ? 'Downloading...' : 'Download Signups'}
      </button>
      {error && (
        <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800 max-w-xs">
          {error}
        </div>
      )}
    </div>
  );
}
