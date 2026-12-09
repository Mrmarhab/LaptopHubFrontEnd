import React, { useState } from 'react';
import { MapPin, Plus } from 'lucide-react';
import { toast } from 'sonner';
import {
  DeliveryAddressForm,
  useAddAddressMutation,
  useAddressesQuery,
  useDistrictRulesQuery,
} from '@/features/checkout';
import { EmptyState } from '@/shared/components/EmptyState';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';
import { Dialog } from '@/shared/ui/Dialog';
import { AddressCard } from '../components/AddressCard';
import { useDeleteAddressMutation, useSetDefaultAddressMutation } from '../hooks/account.queries';

export const AddressesPage: React.FC = () => {
  useDocumentTitle('Delivery Addresses');
  const { data: addresses = [] } = useAddressesQuery();
  const { data: districtRules = [] } = useDistrictRulesQuery();
  const addAddress = useAddAddressMutation();
  const deleteAddress = useDeleteAddressMutation();
  const setDefault = useSetDefaultAddressMutation();

  const [addOpen, setAddOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Delivery Addresses"
        subtitle="Saved Sri Lankan courier locations for Cash on Delivery."
        actions={
          <Button onClick={() => setAddOpen(true)}>
            <Plus className="w-4 h-4" />
            Add Address
          </Button>
        }
      />

      {addresses.length === 0 ? (
        <EmptyState
          icon={<MapPin className="w-6 h-6" />}
          title="No saved addresses"
          description="Add a delivery address so district COD fees calculate automatically at checkout."
          action={<Button onClick={() => setAddOpen(true)}>Add Address</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <AddressCard
              key={addr.id}
              address={addr}
              onMakeDefault={() =>
                setDefault.mutate(addr.id, {
                  onSuccess: () => toast.success('Default delivery address updated.'),
                })
              }
              onDelete={() => setDeleteId(addr.id)}
            />
          ))}
        </div>
      )}

      <Dialog open={addOpen} onClose={() => setAddOpen(false)} title="Add Delivery Address">
        <DeliveryAddressForm
          districtRules={districtRules}
          isSubmitting={addAddress.isPending}
          onCancel={() => setAddOpen(false)}
          onSubmit={async (values) => {
            await addAddress.mutateAsync({
              label: values.label,
              recipientName: values.recipientName,
              phone: values.phone,
              street: values.street,
              city: values.city,
              district: values.district,
              postalCode: values.postalCode,
            });
            setAddOpen(false);
            toast.success('Address saved.');
          }}
        />
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        title="Remove delivery address?"
        description="Existing past orders will retain their delivery record, but this address will be removed from checkout."
        confirmLabel="Remove Address"
        loading={deleteAddress.isPending}
        onConfirm={async () => {
          if (!deleteId) return;
          await deleteAddress.mutateAsync(deleteId);
          setDeleteId(null);
          toast.info('Delivery address removed.');
        }}
      />
    </div>
  );
};
export default AddressesPage;
