import React, { PropsWithChildren, createContext, useCallback, useMemo, useState } from 'react';
import {
  Appointment,
  BarberAvailability,
  BarberAvailabilityView,
  Client,
  DashboardMetrics,
  FinancialRecord,
  GalleryItem,
  InventoryItem,
  LoyaltyReward,
  PaymentRecord,
  Professional,
  ServiceItem,
  Subscription,
} from '../types';

interface AppDataContextValue {
  clients: Client[];
  professionals: Professional[];
  services: ServiceItem[];
  gallery: GalleryItem[];
  appointments: Appointment[];
  financialRecords: FinancialRecord[];
  payments: PaymentRecord[];
  loyaltyRewards: LoyaltyReward[];
  inventory: InventoryItem[];
  subscriptions: Subscription[];
  availabilityView: BarberAvailabilityView;
  metrics: DashboardMetrics;
  addClient: (client: Omit<Client, 'id' | 'visitHistory' | 'loyaltyPoints'>) => void;
  scheduleAppointment: (payload: Omit<Appointment, 'id' | 'status'> & { status?: Appointment['status'] }) => void;
  cancelAppointment: (appointmentId: string) => void;
  updateAvailability: (professionalId: string, availability: Partial<BarberAvailability>) => void;
  logFinancialRecord: (record: Omit<FinancialRecord, 'id'>) => void;
  updateInventoryItem: (itemId: string, quantity: number) => void;
  registerPayment: (payment: Omit<PaymentRecord, 'id'>) => void;
  addLoyaltyPoints: (clientId: string, points: number, note?: string) => void;
  redeemLoyaltyReward: (clientId: string, pointsRequired: number, note?: string) => void;
  createSubscription: (subscription: Omit<Subscription, 'id' | 'status'> & { status?: Subscription['status'] }) => void;
  toggleAvailabilityView: (view: BarberAvailabilityView) => void;
}

export const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

const generateId = () => Math.random().toString(36).slice(2);

const initialServices: ServiceItem[] = [
  {
    id: 'svc-1',
    name: 'Corte clássico',
    duration: 45,
    price: 55,
    description: 'Acabamento preciso com tesoura e navalha.',
  },
  {
    id: 'svc-2',
    name: 'Barba completa',
    duration: 30,
    price: 40,
    description: 'Toalha quente, massagem facial e finalização.',
  },
  {
    id: 'svc-3',
    name: 'Combo corte + barba',
    duration: 75,
    price: 90,
    description: 'Experiência completa com os dois serviços mais procurados.',
  },
  {
    id: 'svc-4',
    name: 'Tratamento VIP',
    duration: 90,
    price: 150,
    description: 'Clientes premium com hidratação capilar e cuidados extras.',
  },
];

const initialProfessionals: Professional[] = [
  {
    id: 'pro-1',
    name: 'João Faria',
    specialties: ['cortes clássicos', 'barba'],
    availability: {
      workingDays: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'],
      startTime: '09:00',
      endTime: '19:00',
      blockedSlots: ['2024-06-06T15:00'],
    },
  },
  {
    id: 'pro-2',
    name: 'Carlos Lima',
    specialties: ['navalha', 'design de barba'],
    availability: {
      workingDays: ['Ter', 'Qua', 'Qui', 'Sex', 'Sab'],
      startTime: '10:00',
      endTime: '20:00',
      blockedSlots: ['2024-06-07T11:00'],
    },
  },
  {
    id: 'pro-3',
    name: 'Renata Souza',
    specialties: ['cortes modernos', 'tratamentos faciais'],
    availability: {
      workingDays: ['Qua', 'Qui', 'Sex', 'Sab'],
      startTime: '11:00',
      endTime: '21:00',
      blockedSlots: [],
    },
  },
];

const initialClients: Client[] = [
  {
    id: 'cli-1',
    name: 'Matheus Andrade',
    phone: '+55 11 99999-0001',
    email: 'matheus@example.com',
    photoUrl: 'https://i.pravatar.cc/150?img=12',
    notes: 'Prefere acabamento com navalha e produtos sem fragrância.',
    loyaltyPoints: 8,
    visitHistory: [
      {
        id: 'visit-1',
        date: '2024-05-20',
        serviceId: 'svc-3',
        professionalId: 'pro-1',
        notes: 'Solicitou hidratação extra.',
      },
    ],
    subscription: {
      id: 'sub-1',
      clientId: 'cli-1',
      planName: 'VIP Mensal',
      monthlyPrice: 199,
      benefits: ['2 cortes por mês', 'Produtos premium', 'Agendamento prioritário'],
      status: 'active',
      renewalDate: '2024-07-01',
    },
  },
  {
    id: 'cli-2',
    name: 'Lucas Pereira',
    phone: '+55 11 98888-0002',
    email: 'lucas@example.com',
    loyaltyPoints: 2,
    visitHistory: [],
  },
];

const initialAppointments: Appointment[] = [
  {
    id: 'apt-1',
    clientId: 'cli-1',
    professionalId: 'pro-1',
    serviceId: 'svc-3',
    date: '2024-06-08',
    time: '14:00',
    status: 'confirmed',
    confirmationChannel: 'whatsapp',
  },
  {
    id: 'apt-2',
    clientId: 'cli-2',
    professionalId: 'pro-2',
    serviceId: 'svc-1',
    date: '2024-06-09',
    time: '10:30',
    status: 'pending',
    confirmationChannel: 'notification',
  },
];

const initialGallery: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Corte degradê clássico',
    imageUrl: 'https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?auto=format&fit=crop&w=600&q=80',
    tags: ['cabelo', 'degradê'],
    description: 'Transição suave perfeita para o dia a dia.',
  },
  {
    id: 'gal-2',
    title: 'Barba desenhada',
    imageUrl: 'https://images.unsplash.com/photo-1593702095140-4e87eb8e8cde?auto=format&fit=crop&w=600&q=80',
    tags: ['barba'],
    description: 'Contorno marcado valorizando o formato do rosto.',
  },
];

const initialFinancialRecords: FinancialRecord[] = [
  {
    id: 'fin-1',
    appointmentId: 'apt-1',
    type: 'sale',
    amount: 90,
    date: '2024-05-20',
    description: 'Combo corte + barba',
  },
  {
    id: 'fin-2',
    type: 'expense',
    amount: 120,
    date: '2024-05-22',
    description: 'Reposição de navalhas',
  },
  {
    id: 'fin-3',
    type: 'commission',
    amount: 45,
    date: '2024-05-20',
    description: 'Comissão João Faria',
  },
];

const initialPayments: PaymentRecord[] = [
  {
    id: 'pay-1',
    clientId: 'cli-1',
    appointmentId: 'apt-1',
    method: 'pix',
    amount: 90,
    status: 'paid',
    date: '2024-05-20',
    notes: 'Pagamento instantâneo confirmado.',
  },
];

const initialInventory: InventoryItem[] = [
  {
    id: 'inv-1',
    name: 'Pomada modeladora',
    quantity: 24,
    minimum: 10,
    unit: 'un',
    lastUpdated: '2024-05-28',
  },
  {
    id: 'inv-2',
    name: 'Toalhas',
    quantity: 55,
    minimum: 40,
    unit: 'un',
    lastUpdated: '2024-05-28',
  },
  {
    id: 'inv-3',
    name: 'Navalhas descartáveis',
    quantity: 120,
    minimum: 80,
    unit: 'un',
    lastUpdated: '2024-05-27',
  },
];

const initialLoyaltyRewards: LoyaltyReward[] = [
  {
    id: 'lr-1',
    clientId: 'cli-1',
    pointsEarned: 2,
    date: '2024-05-20',
    note: 'Combo corte + barba',
  },
];

const initialSubscriptions: Subscription[] = initialClients
  .map((client) => client.subscription)
  .filter((sub): sub is Subscription => Boolean(sub));

export const AppDataProvider = ({ children }: PropsWithChildren) => {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [professionals, setProfessionals] = useState<Professional[]>(initialProfessionals);
  const [services] = useState<ServiceItem[]>(initialServices);
  const [gallery] = useState<GalleryItem[]>(initialGallery);
  const [financialRecords, setFinancialRecords] = useState<FinancialRecord[]>(initialFinancialRecords);
  const [payments, setPayments] = useState<PaymentRecord[]>(initialPayments);
  const [loyaltyRewards, setLoyaltyRewards] = useState<LoyaltyReward[]>(initialLoyaltyRewards);
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(initialSubscriptions);
  const [availabilityView, setAvailabilityView] = useState<BarberAvailabilityView>('daily');

  const addClient = useCallback((payload: Omit<Client, 'id' | 'visitHistory' | 'loyaltyPoints'>) => {
    setClients((prev) => [
      ...prev,
      {
        ...payload,
        id: `cli-${generateId()}`,
        visitHistory: [],
        loyaltyPoints: 0,
      },
    ]);
  }, []);

  const scheduleAppointment = useCallback(
    (payload: Omit<Appointment, 'id' | 'status'> & { status?: Appointment['status'] }) => {
      const appointment: Appointment = {
        ...payload,
        id: `apt-${generateId()}`,
        status: payload.status ?? 'confirmed',
      };
      setAppointments((prev) => [...prev, appointment]);
      setFinancialRecords((prev) => [
        ...prev,
        {
          id: `fin-${generateId()}`,
          appointmentId: appointment.id,
          type: 'sale',
          amount: services.find((svc) => svc.id === appointment.serviceId)?.price ?? 0,
          date: appointment.date,
          description: `Serviço ${appointment.serviceId}`,
        },
      ]);
    },
    [services],
  );

  const cancelAppointment = useCallback((appointmentId: string) => {
    setAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === appointmentId
          ? {
              ...appointment,
              status: 'cancelled',
            }
          : appointment,
      ),
    );
  }, []);

  const updateAvailability = useCallback((professionalId: string, availability: Partial<BarberAvailability>) => {
    setProfessionals((prev) =>
      prev.map((professional) =>
        professional.id === professionalId
          ? {
              ...professional,
              availability: {
                ...professional.availability,
                ...availability,
                blockedSlots: availability.blockedSlots ?? professional.availability.blockedSlots,
              },
            }
          : professional,
      ),
    );
  }, []);

  const logFinancialRecord = useCallback((record: Omit<FinancialRecord, 'id'>) => {
    setFinancialRecords((prev) => [
      ...prev,
      {
        ...record,
        id: `fin-${generateId()}`,
      },
    ]);
  }, []);

  const updateInventoryItem = useCallback((itemId: string, quantity: number) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity,
              lastUpdated: new Date().toISOString().split('T')[0],
            }
          : item,
      ),
    );
  }, []);

  const registerPayment = useCallback((payment: Omit<PaymentRecord, 'id'>) => {
    setPayments((prev) => [
      ...prev,
      {
        ...payment,
        id: `pay-${generateId()}`,
      },
    ]);
  }, []);

  const addLoyaltyPoints = useCallback((clientId: string, points: number, note?: string) => {
    const reward: LoyaltyReward = {
      id: `lr-${generateId()}`,
      clientId,
      pointsEarned: points,
      date: new Date().toISOString().split('T')[0],
      note,
    };
    setLoyaltyRewards((prev) => [...prev, reward]);
    setClients((prev) =>
      prev.map((client) =>
        client.id === clientId
          ? {
              ...client,
              loyaltyPoints: client.loyaltyPoints + points,
            }
          : client,
      ),
    );
  }, []);

  const redeemLoyaltyReward = useCallback((clientId: string, pointsRequired: number, note?: string) => {
    setClients((prev) =>
      prev.map((client) =>
        client.id === clientId
          ? {
              ...client,
              loyaltyPoints: Math.max(0, client.loyaltyPoints - pointsRequired),
            }
          : client,
      ),
    );
    const reward: LoyaltyReward = {
      id: `lr-${generateId()}`,
      clientId,
      pointsEarned: -pointsRequired,
      date: new Date().toISOString().split('T')[0],
      note,
    };
    setLoyaltyRewards((prev) => [...prev, reward]);
  }, []);

  const createSubscription = useCallback(
    (subscription: Omit<Subscription, 'id' | 'status'> & { status?: Subscription['status'] }) => {
      const newSubscription: Subscription = {
        ...subscription,
        id: `sub-${generateId()}`,
        status: subscription.status ?? 'active',
      };
      setSubscriptions((prev) => [...prev, newSubscription]);
      setClients((prev) =>
        prev.map((client) =>
          client.id === subscription.clientId
            ? {
                ...client,
                subscription: newSubscription,
              }
            : client,
        ),
      );
    },
    [],
  );

  const toggleAvailabilityView = useCallback((view: BarberAvailabilityView) => {
    setAvailabilityView(view);
  }, []);

  const metrics = useMemo<DashboardMetrics>(() => {
    const totalClients = clients.length;
    const todayStr = new Date().toISOString().split('T')[0];
    const todayAppointments = appointments.filter((appointment) => appointment.date === todayStr).length;
    const monthlyRevenue = financialRecords
      .filter((record) => record.type === 'sale')
      .reduce((acc, record) => acc + record.amount, 0);
    const loyaltyMembers = clients.filter((client) => client.loyaltyPoints > 0).length;

    return {
      totalClients,
      todayAppointments,
      monthlyRevenue,
      loyaltyMembers,
    };
  }, [appointments, clients, financialRecords]);

  const value = useMemo(
    () => ({
      clients,
      professionals,
      services,
      gallery,
      appointments,
      financialRecords,
      payments,
      loyaltyRewards,
      inventory,
      subscriptions,
      availabilityView,
      metrics,
      addClient,
      scheduleAppointment,
      cancelAppointment,
      updateAvailability,
      logFinancialRecord,
      updateInventoryItem,
      registerPayment,
      addLoyaltyPoints,
      redeemLoyaltyReward,
      createSubscription,
      toggleAvailabilityView,
    }),
    [
      addClient,
      appointments,
      availabilityView,
      cancelAppointment,
      clients,
      createSubscription,
      gallery,
      inventory,
      logFinancialRecord,
      loyaltyRewards,
      metrics,
      payments,
      professionals,
      registerPayment,
      scheduleAppointment,
      services,
      financialRecords,
      subscriptions,
      updateAvailability,
      updateInventoryItem,
      addLoyaltyPoints,
      redeemLoyaltyReward,
      toggleAvailabilityView,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
};

export const useAppData = () => {
  const context = React.useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData deve ser utilizado dentro de um AppDataProvider');
  }
  return context;
};
