'use client';
import TextField from '@/app/elements/input/input';
import AddIcon from '@/assets/icons/add.svg';
import VisaIcon from '@/assets/icons/visa.svg';
import MasterCardIcon from '@/assets/icons/mastercard.svg';
import { useFormContext } from 'react-hook-form';
import { useState } from 'react';
import { CardsResponse, useCards } from '@/api/payment/card';
import axios from 'axios';
export interface IProduct {
  id: number;
  price: number;
  name: string;
}

const Payment = () => {
  const [addNew, setAddNew] = useState(false);
  const [expirationError, setExpirationError] = useState('');
  const { getValues, register, setValue } = useFormContext();
  const { data: cardsData } = useCards();
  const payment = getValues('payment');
  const selectedCard = getValues('selectedCard');
  const tabs = ['Card', 'Cash', 'Check', 'ACH'];
  const handleSelectCard = (card: CardsResponse) => {
    setAddNew(false);
    setValue('selectedCard', card);
  };

  const handleChangeExpire = (value: string) => {
    let input = value.replace(/\D/g, '');

    if (input.length > 4) {
      input = input.slice(0, 4);
    }
    const month = input.slice(0, 2);
    const year = input.slice(2);

    if (
      Number(month) < 1 ||
      Number(month) > 12 ||
      Number(year) < new Date().getFullYear() % 100 ||
      (Number(year) === new Date().getFullYear() % 100 &&
        new Date().getMonth() + 1 > Number(month))
    ) {
      setExpirationError('Not valid date');
    } else {
      setExpirationError('');
    }

    if (input.length > 2) {
      input = `${month}/${year}`;
    }
    setValue('payment.expiry', input);
  };

  const handleChangeCVV = async (value: string) => {
    if (value.length === 3) {
      const token = await axios.post(
        'https://cdn.cardknox.com/api/ifields/gettoken',
        {
          xData: value,
          xKey: 'ifields_shmilicomdev0d9267b98e4e4bc69282422b2',
          xReferrer:
            'https://cdpn.io/cardknox/fullpage/Bajdzvv?anon=true&view=',
          xSoftwareName: 'SLFSTRG',
          xSoftwareVersion: '1.0',
          xThreeDSData: { xEci: '', xCavv: '', xId: '' },
          xThreeDSEnabled: true,
          xTokenType: 'cvv',
          xTokenVersion: 3,
          xVersion: '2.6.2006.0102',
        },
      );
      setValue('payment.cvvToken', token.data.xResultData.xToken);
    }
    setValue('payment.cvv', value);
  };

  const handleChangeCardNumber = async (value: string) => {
    if (value.trim().length === 19) {
      const token = await axios.post(
        'https://cdn.cardknox.com/api/ifields/gettoken',
        {
          xData: value,
          xKey: 'ifields_shmilicomdev0d9267b98e4e4bc69282422b2',
          xReferrer:
            'https://cdpn.io/cardknox/fullpage/Bajdzvv?anon=true&view=',
          xSoftwareName: 'SLFSTRG',
          xSoftwareVersion: '1.0',
          xThreeDSData: { xEci: '', xCavv: '', xId: '' },
          xThreeDSEnabled: true,
          xTokenType: 'card',
          xTokenVersion: 3,
          xVersion: '2.6.2006.0102',
          xCVV: getValues('payment.cvv'),
        },
      );
      setValue('payment.token', token.data.xResultData.xToken);
    }
    value = value
      .replace(/\D/g, '')
      .replace(/(\d{4})/g, '$1 ')
      .trim();
    setValue('payment.cardNumber', value);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        <div className="flex w-full flex-col gap-4">
          <div className="flex gap-1">
            <span className="font-semibold text-gray-600">Payment Method</span>
            <span className="text-red-400">*</span>
          </div>
          <div className="flex w-full justify-between rounded-xl border border-gray-200 bg-gray-100 p-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                {...register('payment.method')}
                onClick={() => setValue('payment.method', tab)}
                className={`flex w-1/4 items-center justify-center whitespace-nowrap rounded-lg px-4 py-2 transition ${
                  payment?.method === tab
                    ? 'text-blue-sky-dark bg-white font-semibold'
                    : 'text-gray-500'
                }`}
              >
                {tab}
                {tab === 'Card' && cardsData?.length ? (
                  <span className="text-base font-normal text-gray-400">
                    &nbsp; ({cardsData.length})
                  </span>
                ) : (
                  ''
                )}
              </button>
            ))}
          </div>
          {payment?.method === 'Card' && (
            <>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  className="flex min-h-[51px] min-w-[51px] items-center justify-center rounded-lg bg-primary-100"
                  onClick={() => setAddNew(true)}
                >
                  <AddIcon className="text-blue-500" />
                </button>

                {cardsData &&
                  cardsData.length &&
                  cardsData.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      {...register('selectedCard')}
                      onClick={() => handleSelectCard(card)}
                      className={`hover:shadow-md flex h-[51px] min-w-max items-center gap-2 overflow-scroll rounded-lg bg-white px-4 py-2 transition ${
                        selectedCard === card.id
                          ? 'border-blue-sky-dark border-[1px]'
                          : 'bg-white'
                      }`}
                    >
                      {card.cardType === 'Visa' ? (
                        <VisaIcon />
                      ) : (
                        <MasterCardIcon />
                      )}
                      <span className="whitespace-nowrap font-medium text-gray-700">
                        **** {card.cardNumber}
                      </span>
                    </button>
                  ))}
              </div>
              {addNew && (
                <div className="flex w-full flex-col gap-2 rounded-xl border-[1px] border-[#E2E8F0] bg-white p-4">
                  <TextField
                    {...register('payment.cardNumber')}
                    inputClassName="h-12 rounded-xl"
                    id="cardNumber"
                    maxLength={19}
                    label="Card Number"
                    placeholder="Card Number"
                    onChange={(e) => handleChangeCardNumber(e.target.value)}
                    value={payment.cardNumber || ''}
                  />
                  <div className="flex gap-4">
                    <TextField
                      {...register('payment.expiry')}
                      inputClassName="h-12 rounded-xl"
                      id="expiry"
                      label="Expiry"
                      placeholder="Expiry"
                      onChange={(e) => handleChangeExpire(e.target.value)}
                      error={expirationError}
                      value={payment.expiry || ''}
                    />
                    <TextField
                      {...register('payment.cvv')}
                      inputClassName="h-12 rounded-xl"
                      id="cvv"
                      type="number"
                      label="CVV"
                      placeholder="CVV"
                      maxLength={3}
                      onChange={(e) => handleChangeCVV(e.target.value)}
                      value={payment.cvv || ''}
                    />
                  </div>
                  <TextField
                    {...register('payment.holderName')}
                    inputClassName="h-12 rounded-xl"
                    id="holderName"
                    label="Cardholder's Name"
                    placeholder="Cardholder's Name"
                    onChange={(e) =>
                      setValue('payment.holderName', e.target.value)
                    }
                    value={payment.holderName || ''}
                  />
                </div>
              )}
            </>
          )}
          {payment?.method === 'Cash' && (
            <div className="flex w-full flex-col gap-2 rounded-xl border-[1px] border-[#E2E8F0] bg-white p-4">
              <TextField
                {...register('payment.change')}
                inputClassName="h-12 rounded-xl"
                id="change"
                label="Cash Given"
                placeholder="Cash Given"
                type="number"
                onChange={(e) => setValue('payment.change', e.target.value)}
                value={payment.change || ''}
              />
              <div className="flex w-full justify-between text-gray-600">
                <span>Change:</span>
                <span>${payment.total ? payment.total.toFixed(2) : 0}</span>
              </div>
            </div>
          )}
          {payment?.method === 'Check' && (
            <div className="flex w-full flex-col gap-2 rounded-xl border-[1px] border-[#E2E8F0] bg-white p-4">
              <TextField
                {...register('payment.checkNumber')}
                inputClassName="h-12 rounded-xl"
                id="checkNumber"
                label="Check Number"
                placeholder="Check Number"
                type="number"
                onChange={(e) =>
                  setValue('payment.checkNumber', e.target.value)
                }
                value={payment.checkNumber || ''}
              />
              <TextField
                {...register('payment.amount')}
                inputClassName="h-12 rounded-xl"
                id="amount"
                label="Amount"
                placeholder="Amount"
                type="number"
                onChange={(e) => setValue('payment.amount', e.target.value)}
                value={payment.amount || ''}
              />
            </div>
          )}
          {payment?.method === 'ACH' && (
            <div className="flex w-full flex-col gap-2 rounded-xl border-[1px] border-[#E2E8F0] bg-white p-4">
              <TextField
                {...register('payment.accountNumber')}
                inputClassName="h-12 rounded-xl"
                id="accountNumber"
                label="Account Number"
                placeholder="Account Number"
                type="number"
                onChange={(e) =>
                  setValue('payment.accountNumber', e.target.value)
                }
                value={payment.accountNumber || ''}
              />
              <TextField
                {...register('payment.routineNumber')}
                inputClassName="h-12 rounded-xl"
                id="routineNumber"
                label="Routing Number"
                placeholder="Routing Number"
                type="number"
                onChange={(e) =>
                  setValue('payment.routineNumber', e.target.value)
                }
                value={payment.routineNumber || ''}
              />
              <TextField
                {...register('payment.name')}
                inputClassName="h-12 rounded-xl"
                id="name"
                label="Name"
                placeholder="Name"
                onChange={(e) => setValue('payment.name', e.target.value)}
                value={payment.name || ''}
              />
              <TextField
                {...register('payment.amount')}
                inputClassName="h-12 rounded-xl"
                id="amount"
                label="Amount"
                placeholder="Amount"
                type="number"
                onChange={(e) => setValue('payment.amount', e.target.value)}
                value={payment.amount || ''}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payment;
