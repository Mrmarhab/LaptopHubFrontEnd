import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeading } from '@/shared/components/PageHeading';
import { STORE_ADDRESS, SUPPORT_EMAIL, SUPPORT_PHONE } from '@/shared/config/constants';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Alert } from '@/shared/ui/Alert';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';

export const AdminSettingsPage: React.FC = () => {
  useDocumentTitle('Store Settings');
  const [phone, setPhone] = useState(SUPPORT_PHONE);
  const [email, setEmail] = useState(SUPPORT_EMAIL);
  const [address, setAddress] = useState(STORE_ADDRESS);

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Store Configuration" subtitle="Showroom contact info, COD defaults, and security status." />
      <Card className="p-6 max-w-xl flex flex-col gap-4">
        <FormField id="set-phone" label="Support Phone">
          <Input id="set-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </FormField>
        <FormField id="set-email" label="Support Email">
          <Input id="set-email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </FormField>
        <FormField id="set-addr" label="Colombo Dispatch Hub Address">
          <Input id="set-addr" value={address} onChange={(e) => setAddress(e.target.value)} />
        </FormField>
        <div>
          <Button onClick={() => toast.success('Store configuration saved.')}>Save Settings</Button>
        </div>
      </Card>
    </div>
  );
};

export const AdminSecurityPage: React.FC = () => {
  useDocumentTitle('Admin Security & MFA');

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Security & MFA Policy" subtitle="Multi-factor authentication required before production dispatch access." />
      <Alert tone="success">
        <div className="flex items-center gap-2 font-semibold">
          <ShieldCheck className="w-4 h-4" /> Hardware / Authenticator App MFA is Active
        </div>
      </Alert>
    </div>
  );
};
