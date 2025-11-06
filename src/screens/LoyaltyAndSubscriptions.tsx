import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppData } from '@context/AppDataContext';
import { Section } from '@components/Section';
import { Card } from '@components/Card';

export const LoyaltyAndSubscriptions = () => {
  const {
    clients,
    loyaltyRewards,
    subscriptions,
    addLoyaltyPoints,
    redeemLoyaltyReward,
    createSubscription,
  } = useAppData();
  const [pointsForm, setPointsForm] = useState({ clientId: clients[0]?.id ?? '', points: '1', note: '' });
  const [redeemForm, setRedeemForm] = useState({ clientId: clients[0]?.id ?? '', points: '10', note: '' });
  const [subscriptionForm, setSubscriptionForm] = useState({
    clientId: clients[0]?.id ?? '',
    planName: 'VIP Mensal',
    monthlyPrice: '199',
    benefits: '2 cortes por mês, produtos premium, agendamento prioritário',
    renewalDate: new Date().toISOString().split('T')[0],
  });

  const loyaltyHistory = useMemo(() => loyaltyRewards.slice().reverse(), [loyaltyRewards]);

  const onAddPoints = () => {
    if (!pointsForm.clientId || !pointsForm.points) {
      return;
    }
    addLoyaltyPoints(pointsForm.clientId, Number(pointsForm.points), pointsForm.note);
    setPointsForm((prev) => ({ ...prev, note: '' }));
  };

  const onRedeem = () => {
    if (!redeemForm.clientId || !redeemForm.points) {
      return;
    }
    redeemLoyaltyReward(redeemForm.clientId, Number(redeemForm.points), redeemForm.note);
    setRedeemForm((prev) => ({ ...prev, note: '' }));
  };

  const onCreateSubscription = () => {
    if (!subscriptionForm.clientId || !subscriptionForm.planName) {
      return;
    }
    createSubscription({
      clientId: subscriptionForm.clientId,
      planName: subscriptionForm.planName,
      monthlyPrice: Number(subscriptionForm.monthlyPrice),
      benefits: subscriptionForm.benefits.split(',').map((item) => item.trim()),
      renewalDate: subscriptionForm.renewalDate,
    });
  };

  return (
    <Section
      title="Fidelização e assinaturas"
      description="Reforce o relacionamento com programas de pontos, cortes grátis e assinaturas VIP."
    >
      <Card bordered>
        <Text style={styles.cardTitle}>Adicionar pontos</Text>
        <View style={styles.formRow}>
          <TextInput
            placeholder="Cliente"
            value={pointsForm.clientId}
            onChangeText={(clientId) => setPointsForm((prev) => ({ ...prev, clientId }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Pontos"
            keyboardType="number-pad"
            value={pointsForm.points}
            onChangeText={(points) => setPointsForm((prev) => ({ ...prev, points }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Observação"
            value={pointsForm.note}
            onChangeText={(note) => setPointsForm((prev) => ({ ...prev, note }))}
            style={styles.input}
          />
          <Pressable style={styles.primaryButton} onPress={onAddPoints}>
            <Text style={styles.primaryText}>Adicionar pontos</Text>
          </Pressable>
        </View>
      </Card>

      <Card bordered>
        <Text style={styles.cardTitle}>Resgatar recompensa (ex: 10 cortes = 1 grátis)</Text>
        <View style={styles.formRow}>
          <TextInput
            placeholder="Cliente"
            value={redeemForm.clientId}
            onChangeText={(clientId) => setRedeemForm((prev) => ({ ...prev, clientId }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Pontos necessários"
            keyboardType="number-pad"
            value={redeemForm.points}
            onChangeText={(points) => setRedeemForm((prev) => ({ ...prev, points }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Notas"
            value={redeemForm.note}
            onChangeText={(note) => setRedeemForm((prev) => ({ ...prev, note }))}
            style={styles.input}
          />
          <Pressable style={styles.secondaryButton} onPress={onRedeem}>
            <Text style={styles.secondaryText}>Resgatar</Text>
          </Pressable>
        </View>
      </Card>

      <Card bordered>
        <Text style={styles.cardTitle}>Cadastrar assinatura mensal</Text>
        <View style={styles.formRow}>
          <TextInput
            placeholder="Cliente"
            value={subscriptionForm.clientId}
            onChangeText={(clientId) => setSubscriptionForm((prev) => ({ ...prev, clientId }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Nome do plano"
            value={subscriptionForm.planName}
            onChangeText={(planName) => setSubscriptionForm((prev) => ({ ...prev, planName }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Valor mensal"
            keyboardType="decimal-pad"
            value={subscriptionForm.monthlyPrice}
            onChangeText={(monthlyPrice) => setSubscriptionForm((prev) => ({ ...prev, monthlyPrice }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Benefícios (separe por vírgula)"
            value={subscriptionForm.benefits}
            onChangeText={(benefits) => setSubscriptionForm((prev) => ({ ...prev, benefits }))}
            style={[styles.input, styles.inputMultiline]}
            multiline
          />
          <TextInput
            placeholder="Data de renovação"
            value={subscriptionForm.renewalDate}
            onChangeText={(renewalDate) => setSubscriptionForm((prev) => ({ ...prev, renewalDate }))}
            style={styles.input}
          />
          <Pressable style={styles.primaryButton} onPress={onCreateSubscription}>
            <Text style={styles.primaryText}>Criar assinatura</Text>
          </Pressable>
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Histórico de pontos</Text>
        <FlatList
          data={loyaltyHistory}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const client = clients.find((cli) => cli.id === item.clientId);
            return (
              <View style={styles.historyRow}>
                <View>
                  <Text style={styles.historyTitle}>{client?.name ?? 'Cliente'}</Text>
                  <Text style={styles.historySubtitle}>{item.date}</Text>
                  {item.note ? <Text style={styles.historyNote}>{item.note}</Text> : null}
                </View>
                <Text
                  style={[styles.historyPoints, item.pointsEarned < 0 ? styles.historyNegative : styles.historyPositive]}
                >
                  {item.pointsEarned > 0 ? '+' : ''}
                  {item.pointsEarned}
                </Text>
              </View>
            );
          }}
        />
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Clientes assinantes</Text>
        <FlatList
          data={subscriptions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const client = clients.find((cli) => cli.id === item.clientId);
            return (
              <View style={styles.subscriptionRow}>
                <View>
                  <Text style={styles.historyTitle}>{client?.name ?? 'Cliente'}</Text>
                  <Text style={styles.historySubtitle}>{item.planName}</Text>
                  <Text style={styles.historyNote}>Renova em {item.renewalDate}</Text>
                  <Text style={styles.benefits}>Benefícios: {item.benefits.join(', ')}</Text>
                </View>
                <View style={styles.subscriptionBadge}>
                  <Text style={styles.subscriptionText}>{item.status.toUpperCase()}</Text>
                </View>
              </View>
            );
          }}
        />
      </Card>
    </Section>
  );
};

const styles = StyleSheet.create({
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  formRow: {
    gap: 12,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
  },
  inputMultiline: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  primaryButton: {
    backgroundColor: '#0ea5e9',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#f97316',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
  },
  historyTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  historySubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: '#64748b',
  },
  historyNote: {
    marginTop: 4,
    fontSize: 13,
    color: '#1d4ed8',
  },
  historyPoints: {
    fontSize: 16,
    fontWeight: '700',
  },
  historyPositive: {
    color: '#16a34a',
  },
  historyNegative: {
    color: '#dc2626',
  },
  subscriptionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e2e8f0',
  },
  benefits: {
    marginTop: 6,
    fontSize: 13,
    color: '#0369a1',
  },
  subscriptionBadge: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  subscriptionText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
