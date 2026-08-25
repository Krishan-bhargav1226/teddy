import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Address } from '../../types';
import { Button } from '../../components/Button';
import { MapPin, User, Phone, Mail, Gift, ArrowRight } from 'lucide-react';

const addressSchema = z.object({
  fullName: z.string().min(2, 'Full name is required (min 2 characters)'),
  phone: z.string().min(10, 'Valid 10-digit phone number required'),
  email: z.string().email('Valid email address required'),
  street: z.string().min(5, 'Street address is required'),
  apartment: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().min(5, 'Valid Zip / Pincode required'),
  addressType: z.enum(['home', 'work', 'other']),
  isGiftRecipient: z.boolean().optional(),
  recipientMessage: z.string().optional(),
});

type AddressFormData = z.infer<typeof addressSchema>;

export interface AddressFormProps {
  initialValues?: Address | null;
  onSubmitAddress: (address: Address) => void;
}

export const AddressForm: React.FC<AddressFormProps> = ({
  initialValues,
  onSubmitAddress,
}) => {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: initialValues || {
      fullName: 'Alexander Wright',
      phone: '555-019-2834',
      email: 'alex.wright@example.com',
      street: '742 Evergreen Terrace',
      apartment: 'Apt 4B',
      city: 'Seattle',
      state: 'WA',
      pincode: '98101',
      addressType: 'home',
      isGiftRecipient: true,
      recipientMessage: 'Happy Birthday! Wishing you all the warmth in the world.',
    },
  });

  const isGift = watch('isGiftRecipient');

  const onFormSubmit = (data: AddressFormData) => {
    onSubmitAddress(data as Address);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      
      <div className="border-b border-blush-200 pb-4">
        <h2 className="text-xl font-heading font-bold text-chocolate-900 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-honey-600" />
          <span>Step 1: Shipping Address & Gift Options</span>
        </h2>
        <p className="text-xs text-chocolate-600 mt-1">
          Enter where you want your gift delivered.
        </p>
      </div>

      {/* Recipient Personal Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-chocolate-900 mb-1">
            Full Name *
          </label>
          <div className="relative">
            <input
              type="text"
              {...register('fullName')}
              placeholder="e.g. Eleanor Vance"
              className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400"
            />
            <User className="w-4 h-4 text-chocolate-400 absolute left-3 top-3" />
          </div>
          {errors.fullName && (
            <p className="text-[11px] text-rose-600 mt-1">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-chocolate-900 mb-1">
            Phone Number *
          </label>
          <div className="relative">
            <input
              type="tel"
              {...register('phone')}
              placeholder="e.g. 555-019-2834"
              className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400"
            />
            <Phone className="w-4 h-4 text-chocolate-400 absolute left-3 top-3" />
          </div>
          {errors.phone && (
            <p className="text-[11px] text-rose-600 mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-chocolate-900 mb-1">
          Email Address (For Tracking Updates) *
        </label>
        <div className="relative">
          <input
            type="email"
            {...register('email')}
            placeholder="e.g. eleanor@example.com"
            className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400"
          />
          <Mail className="w-4 h-4 text-chocolate-400 absolute left-3 top-3" />
        </div>
        {errors.email && (
          <p className="text-[11px] text-rose-600 mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Street & Location */}
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-chocolate-900 mb-1">
            Street Address *
          </label>
          <input
            type="text"
            {...register('street')}
            placeholder="House / Building No, Street Name"
            className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400"
          />
          {errors.street && (
            <p className="text-[11px] text-rose-600 mt-1">{errors.street.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-chocolate-900 mb-1">
              City *
            </label>
            <input
              type="text"
              {...register('city')}
              placeholder="e.g. Seattle"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400"
            />
            {errors.city && (
              <p className="text-[11px] text-rose-600 mt-1">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-chocolate-900 mb-1">
              State / Province *
            </label>
            <input
              type="text"
              {...register('state')}
              placeholder="e.g. WA"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400"
            />
            {errors.state && (
              <p className="text-[11px] text-rose-600 mt-1">{errors.state.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-chocolate-900 mb-1">
              Pincode / Zip *
            </label>
            <input
              type="text"
              {...register('pincode')}
              placeholder="e.g. 98101"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400"
            />
            {errors.pincode && (
              <p className="text-[11px] text-rose-600 mt-1">{errors.pincode.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Address Type */}
      <div>
        <label className="block text-xs font-semibold text-chocolate-900 mb-2">
          Address Type
        </label>
        <div className="flex gap-4">
          {['home', 'work', 'other'].map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer text-xs font-medium text-chocolate-800 capitalize">
              <input
                type="radio"
                value={type}
                {...register('addressType')}
                className="text-honey-500 focus:ring-honey-400"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Gift Options Box */}
      <div className="p-5 bg-blush-50/70 rounded-2xl border border-blush-200 space-y-4">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            {...register('isGiftRecipient')}
            className="w-4 h-4 text-honey-500 rounded border-blush-300 focus:ring-honey-400"
          />
          <span className="text-xs font-semibold text-chocolate-900 flex items-center gap-1.5">
            <Gift className="w-4 h-4 text-honey-600" />
            <span>This is a gift order for someone special</span>
          </span>
        </label>

        {isGift && (
          <div className="space-y-3 pt-1">
            <label className="block text-xs font-medium text-chocolate-800">
              Handwritten Card Note:
            </label>
            <textarea
              {...register('recipientMessage')}
              rows={2}
              placeholder="Write your personal message..."
              className="w-full text-xs p-3 rounded-xl border border-blush-200 bg-white text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-1 focus:ring-honey-400"
            />
          </div>
        )}
      </div>

      <Button
        type="submit"
        variant="gold"
        size="lg"
        rightIcon={<ArrowRight className="w-4 h-4" />}
        className="w-full shadow-gold-glow"
      >
        Check Serviceability & Continue
      </Button>

    </form>
  );
};
