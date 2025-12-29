import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Platform } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, LAYOUT } from '@/theme';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES, TRANSACTION_TYPES } from '@/constants';

interface TransactionFormProps {
  initialData?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [type, setType] = useState(initialData?.type || TRANSACTION_TYPES.EXPENSE);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [amount, setAmount] = useState(initialData?.amount?.toString() || '');
  const [category, setCategory] = useState(initialData?.category || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [date, setDate] = useState(
    initialData?.date ? new Date(initialData.date).toISOString().split('T')[0] : 
    new Date().toISOString().split('T')[0]
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = type === TRANSACTION_TYPES.INCOME ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    if (!category) {
      newErrors.category = 'Please select a category';
    }
    if (!description.trim()) {
      newErrors.description = 'Please enter a description';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit({
        type,
        amount: parseFloat(amount),
        category,
        description: description.trim(),
        date: new Date(date).toISOString(),
      });
    }
  };

  const handleTypeSelect = (selectedType: string) => {
    setType(selectedType);
    setCategory('');
    setShowTypeDropdown(false);
  };

  const handleCategorySelect = (categoryId: string) => {
    setCategory(categoryId);
    setShowCategoryDropdown(false);
  };

  const getSelectedCategoryLabel = () => {
    if (!category) return 'Select a category';
    const selected = categories.find(cat => cat.id === category);
    return selected ? `${selected.icon} ${selected.label}` : 'Select a category';
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.form}>
          {/* Type Selection Dropdown */}
          <View style={styles.field}>
            <Text style={styles.label}>Type</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setShowTypeDropdown(!showTypeDropdown)}
            >
              <Text style={styles.dropdownText}>
                {type === TRANSACTION_TYPES.INCOME ? 'Income' : 'Expense'}
              </Text>
              <Text style={styles.dropdownArrow}>{showTypeDropdown ? '▲' : '▼'}</Text>
            </TouchableOpacity>
            {showTypeDropdown && (
              <View style={styles.dropdownMenu}>
                <TouchableOpacity
                  style={[
                    styles.dropdownItem,
                    type === TRANSACTION_TYPES.INCOME && styles.dropdownItemActive,
                  ]}
                  onPress={() => handleTypeSelect(TRANSACTION_TYPES.INCOME)}
                >
                  <Text style={[
                    styles.dropdownItemText,
                    type === TRANSACTION_TYPES.INCOME && styles.dropdownItemTextActive,
                  ]}>
                    Income
                  </Text>
                </TouchableOpacity>
                <View style={styles.dropdownDivider} />
                <TouchableOpacity
                  style={[
                    styles.dropdownItem,
                    type === TRANSACTION_TYPES.EXPENSE && styles.dropdownItemActive,
                  ]}
                  onPress={() => handleTypeSelect(TRANSACTION_TYPES.EXPENSE)}
                >
                  <Text style={[
                    styles.dropdownItemText,
                    type === TRANSACTION_TYPES.EXPENSE && styles.dropdownItemTextActive,
                  ]}>
                    Expense
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Amount */}
          <View style={styles.field}>
            <Text style={styles.label}>Amount</Text>
            <TextInput
              style={[styles.input, errors.amount ? styles.inputError : null]}
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              keyboardType="decimal-pad"
              placeholderTextColor={COLORS.text.light}
            />
            {errors.amount && <Text style={styles.errorText}>{errors.amount}</Text>}
          </View>

          {/* Category */}
          <View style={styles.field}>
            <Text style={styles.label}>Category</Text>
            <TouchableOpacity
              style={[styles.dropdown, errors.category ? styles.inputError : null]}
              onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
            >
              <Text style={[
                styles.dropdownText,
                !category && styles.dropdownPlaceholder
              ]}>
                {getSelectedCategoryLabel()}
              </Text>
              <Text style={styles.dropdownArrow}>{showCategoryDropdown ? '▲' : '▼'}</Text>
            </TouchableOpacity>
            {showCategoryDropdown && (
              <View style={styles.dropdownMenu}>
                <ScrollView style={styles.categoryDropdownScroll}>
                  {categories.map((cat, index) => (
                    <View key={cat.id}>
                      <TouchableOpacity
                        style={[
                          styles.dropdownItem,
                          category === cat.id && styles.dropdownItemActive,
                        ]}
                        onPress={() => handleCategorySelect(cat.id)}
                      >
                        <Text style={styles.categoryDropdownIcon}>{cat.icon}</Text>
                        <Text style={[
                          styles.dropdownItemText,
                          category === cat.id && styles.dropdownItemTextActive,
                        ]}>
                          {cat.label}
                        </Text>
                      </TouchableOpacity>
                      {index < categories.length - 1 && <View style={styles.dropdownDivider} />}
                    </View>
                  ))}
                </ScrollView>
              </View>
            )}
            {errors.category && <Text style={styles.errorText}>{errors.category}</Text>}
          </View>

          {/* Description */}
          <View style={styles.field}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, errors.description ? styles.inputError : null]}
              value={description}
              onChangeText={setDescription}
              placeholder="Enter transaction details"
              placeholderTextColor={COLORS.text.light}
            />
            {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
          </View>

          {/* Date */}
          <View style={styles.field}>
            <Text style={styles.label}>Date</Text>
            <TextInput
              style={styles.input}
              value={date}
              onChangeText={setDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={COLORS.text.light}
            />
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>
                {initialData ? 'Update' : 'Add Transaction'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    borderRadius: LAYOUT.borderRadius.lg,
    marginBottom: SPACING.lg,
    ...LAYOUT.shadow.md,
  },
  form: {
    padding: SPACING.lg,
  },
  field: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  dropdownText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.text.primary,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  dropdownArrow: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text.secondary,
  },
  dropdownMenu: {
    marginTop: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.md,
    backgroundColor: COLORS.background,
    ...LAYOUT.shadow.sm,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  dropdownItemActive: {
    backgroundColor: COLORS.primaryLight,
  },
  dropdownItemText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.text.primary,
  },
  dropdownItemTextActive: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
  dropdownDivider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.text.primary,
    backgroundColor: COLORS.surface,
    ...Platform.select({
      web: { outlineStyle: 'none' as any },
    }),
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  dropdownPlaceholder: {
    color: COLORS.text.secondary,
  },
  categoryDropdownScroll: {
    maxHeight: 250,
  },
  categoryDropdownIcon: {
    fontSize: 20,
    marginRight: SPACING.sm,
  },
  errorText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.danger,
    marginTop: SPACING.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: LAYOUT.borderRadius.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    color: COLORS.text.secondary,
  },
  submitButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: LAYOUT.borderRadius.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    color: COLORS.text.inverse,
  },
});
