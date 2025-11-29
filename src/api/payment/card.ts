import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_CARDS } from './path';

export interface CardsResponse {
  id: number;
  cardNumber: number;
  cardType: string;
  accountHolderName: string;
  tokenizedAccountNumber: string;
  isPrimary: boolean;
}

const getCards = async (tenantId: number): Promise<CardsResponse[]> => {
  const companyId = Cookies.get('companyId') ?? '';
  const result: CardsResponse[] = await API.get(
    `${PATH_CARDS}/${companyId}/${tenantId}`,
  );
  return result;
};

const useCards = () => {
  return useMutation({
    mutationKey: [PATH_CARDS],
    mutationFn: getCards,
  });
};

export { useCards };
