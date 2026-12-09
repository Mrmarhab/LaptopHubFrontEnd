import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/shared/ui/Button';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { Select } from '@/shared/ui/Select';
import { deliveryAddressSchema } from '../schemas/checkout.schemas';
import type { DistrictFeeRule } from '../types/checkout.types';

type AddressFormValues = z.infer<typeof deliveryAddressSchema>;

interface DeliveryAddressFormProps {
  districtRules: DistrictFeeRule[];
  onSubmit: (values: AddressFormValues) => Promise<void>;
  onCancel?: () => void;
  isSubmitting?: boolean;
}

export const DeliveryAddressForm: React.FC<DeliveryAddressFormProps> = ({
  districtRules,
  onSubmit,
  onCancel,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(deliveryAddressSchema),
    defaultValues: {
      district: districtRules[0]?.district ?? 'Colombo',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate>
      <FormField id="addr-label" label="Address label" error={errors.label?.message}>
        <Input id="addr-label" placeholder="Home / Office" error={errors.label?.message} {...register('label')} />
      </FormField>

      <FormField id="addr-recipient" label="Recipient name" error={errors.recipientName?.message}>
        <Input id="addr-recipient" placeholder="Kasun Perera" error={errors.recipientName?.message} {...register('recipientName')} />
      </FormField>

      <FormField id="addr-phone" label="Delivery contact mobile" error={errors.phone?.message}>
        <Input id="addr-phone" type="tel" placeholder="0771234567" error={errors.phone?.message} {...register('phone')} />
      </FormField>

      <FormField id="addr-district" label="District" error={errors.district?.message}>
        <Select id="addr-district" error={errors.district?.message} {...register('district')}>
          {districtRules.map((rule) => (
            <option key={rule.district} value={rule.district}>
              {rule.district} (Rs. {rule.feeLkr.toLocaleString()})
            </option>
          ))}
        </Select>
      </FormField>

      <div className="sm:col-span-2">
        <FormField id="addr-street" label="Street address" error={errors.street?.message}>
          <Input id="addr-street" placeholder="No. 18, Temple Road" error={errors.street?.message} {...register('street')} />
        </FormField>
      </div>

      <FormField id="addr-city" label="City / Town" error={errors.city?.message}>
        <Input id="addr-city" placeholder="Maharagama" error={errors.city?.message} {...register('city')} />
      </FormField>

      <FormField id="addr-postal" label="Postal code (5 digits)" error={errors.postalCode?.message}>
        <Input id="addr-postal" placeholder="10280" maxLength={5} error={errors.postalCode?.message} {...register('postalCode')} />
      </FormField>

      <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={isSubmitting}>
          Save Address
        </Button>
      </div>
    </form>
  );
};
