import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppData } from '@context/AppDataContext';
import { Section } from '@components/Section';
import { Card } from '@components/Card';

export const FinancialDashboard = () => {
  const { financialRecords, payments, logFinancialRecord, registerPayment, services, appointments } =
    useAppData();
  const [recordForm, setRecordForm] = useState({ type: 'sale', amount: '', description: '' });
  const [paymentForm, setPaymentForm] = useState({ clientId: '', amount: '', method: 'pix', notes: '' });

  const totals = useMemo(() => {
    const daily = financialRecords
      .filter((record) => record.type === 'sale')
      .reduce((acc, record) => acc + record.amount, 0);
    const expenses = financialRecords
      .filter((record) => record.type === 'expense')
      .reduce((acc, record) => acc + record.amount, 0);
    const commissions = financialRecords
      .filter((record) => record.type === 'commission')
      .reduce((acc, record) => acc + record.amount, 0);
    return { daily, expenses, commissions };
  }, [financialRecords]);

  const onRegisterRecord = () => {
    if (!recordForm.amount) {
      return;
    }
    logFinancialRecord({
      type: recordForm.type as 'sale' | 'expense' | 'commission',
      amount: Number(recordForm.amount),
      date: new Date().toISOString().split('T')[0],
      description: recordForm.description || 'Movimentação manual',
    });
    setRecordForm({ type: 'sale', amount: '', description: '' });
  };

  const onRegisterPayment = () => {
    if (!paymentForm.amount) {
      return;
    }
    registerPayment({
      clientId: paymentForm.clientId || 'cliente-avulso',
      amount: Number(paymentForm.amount),
      method: paymentForm.method as 'pix' | 'credit' | 'debit',
      status: 'paid',
      date: new Date().toISOString().split('T')[0],
      notes: paymentForm.notes,
    });
    setPaymentForm({ clientId: '', amount: '', method: 'pix', notes: '' });
  };

  return (
    <Section
      title="Financeiro e comissões"
      description="Controle atendimentos, faturamento diário/mensal e comissões da equipe."
    >
      <View style={styles.totalsRow}>
        <SummaryCard label="Faturamento" value={`R$ ${totals.daily.toFixed(2)}`} />
        <SummaryCard label="Despesas" value={`R$ ${totals.expenses.toFixed(2)}`} />
        <SummaryCard label="Comissões" value={`R$ ${totals.commissions.toFixed(2)}`} />
      </View>

      <Card bordered>
        <Text style={styles.cardTitle}>Registrar movimentação</Text>
        <View style={styles.formRow}>
          <View style={styles.pillRow}>
            {[
              { id: 'sale', label: 'Venda' },
              { id: 'expense', label: 'Despesa' },
              { id: 'commission', label: 'Comissão' },
            ].map((item) => (
              <Pressable
                key={item.id}
                style={[styles.pillButton, recordForm.type === item.id && styles.pillButtonActive]}
                onPress={() => setRecordForm((prev) => ({ ...prev, type: item.id }))}
              >
                <Text style={[styles.pillText, recordForm.type === item.id && styles.pillTextActive]}>
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            placeholder="Valor"
            keyboardType="decimal-pad"
            value={recordForm.amount}
            onChangeText={(amount) => setRecordForm((prev) => ({ ...prev, amount }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Descrição"
            value={recordForm.description}
            onChangeText={(description) => setRecordForm((prev) => ({ ...prev, description }))}
            style={styles.input}
          />
          <Pressable style={styles.submitButton} onPress={onRegisterRecord}>
            <Text style={styles.submitText}>Salvar</Text>
          </Pressable>
        </View>
      </Card>

      <Card bordered>
        <Text style={styles.cardTitle}>Registrar pagamento (PIX / cartão)</Text>
        <View style={styles.formRow}>
          <TextInput
            placeholder="Cliente"
            value={paymentForm.clientId}
            onChangeText={(clientId) => setPaymentForm((prev) => ({ ...prev, clientId }))}
            style={styles.input}
          />
          <View style={styles.pillRow}>
            {[
              { id: 'pix', label: 'PIX' },
              { id: 'credit', label: 'Cartão crédito' },
              { id: 'debit', label: 'Cartão débito' },
            ].map((method) => (
              <Pressable
                key={method.id}
                style={[styles.pillButton, paymentForm.method === method.id && styles.pillButtonActive]}
                onPress={() => setPaymentForm((prev) => ({ ...prev, method: method.id }))}
              >
                <Text style={[styles.pillText, paymentForm.method === method.id && styles.pillTextActive]}>
                  {method.label}
                </Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            placeholder="Valor"
            keyboardType="decimal-pad"
            value={paymentForm.amount}
            onChangeText={(amount) => setPaymentForm((prev) => ({ ...prev, amount }))}
            style={styles.input}
          />
          <TextInput
            placeholder="Notas"
            value={paymentForm.notes}
            onChangeText={(notes) => setPaymentForm((prev) => ({ ...prev, notes }))}
            style={styles.input}
          />
          <Pressable style={styles.submitButton} onPress={onRegisterPayment}>
            <Text style={styles.submitText}>Confirmar pagamento</Text>
          </Pressable>
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Histórico financeiro</Text>
        <FlatList
          data={financialRecords.slice().reverse()}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.recordItem}>
              <View>
                <Text style={styles.recordTitle}>{item.description}</Text>
                <Text style={styles.recordSubtitle}>
                  {item.date} • {item.type === 'sale' ? 'Venda' : item.type === 'expense' ? 'Despesa' : 'Comissão'}
                </Text>
              </View>
              <Text style={[styles.recordAmount, item.type === 'expense' && styles.recordAmountExpense]}>
                {item.type === 'expense' ? '-' : '+'}R$ {item.amount.toFixed(2)}
              </Text>
            </View>
          )}
        />
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Pagamentos recentes</Text>
        <FlatList
          data={payments.slice().reverse()}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const appointment = item.appointmentId
              ? appointments.find((apt) => apt.id === item.appointmentId)
              : undefined;
            const service = appointment ? services.find((svc) => svc.id === appointment.serviceId) : undefined;
            return (
              <View style={styles.recordItem}>
                <View>
                  <Text style={styles.recordTitle}>
                    {service?.name ?? 'Pagamento avulso'} ({item.method.toUpperCase()})
                  </Text>
                  <Text style={styles.recordSubtitle}>{item.date} • {item.status === 'paid' ? 'Pago' : 'Pendente'}</Text>
                </View>
                <Text style={styles.recordAmount}>R$ {item.amount.toFixed(2)}</Text>
              </View>
            );
          }}
        />
      </Card>
    </Section>
  );
};

const SummaryCard = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.summaryCard}>
    <Text style={styles.summaryLabel}>{label}</Text>
    <Text style={styles.summaryValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  totalsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  summaryCard: {
    flexGrow: 1,
    minWidth: 160,
    backgroundColor: '#111827',
    borderRadius: 14,
    padding: 16,
  },
  summaryLabel: {
    color: '#9ca3af',
    fontSize: 13,
    textTransform: 'uppercase',
  },
  summaryValue: {
    marginTop: 10,
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  formRow: {
    gap: 12,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pillButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#e2e8f0',
  },
  pillButtonActive: {
    backgroundColor: '#2563eb',
  },
  pillText: {
    color: '#1f2937',
    fontWeight: '600',
  },
  pillTextActive: {
    color: '#ffffff',
  },
  input: {
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
  },
  submitButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  recordItem: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recordTitle: {
    fontSize: 15,
    color: '#1f2937',
    fontWeight: '600',
  },
  recordSubtitle: {
    marginTop: 2,
    fontSize: 13,
    color: '#6b7280',
  },
  recordAmount: {
    fontWeight: '700',
    color: '#16a34a',
  },
  recordAmountExpense: {
    color: '#dc2626',
  },
});
