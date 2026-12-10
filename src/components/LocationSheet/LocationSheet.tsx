import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { formatPlaceName } from '../../services/geocoding';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import {
  City,
  CURRENT_PLACE_ID,
  LocationStatus,
  SavedPlace,
  UserLocation,
} from '../../types';
import { placeId, searchCities } from '../../utils/search';
import { BottomSheet } from '../BottomSheet';
import {
  ChevronIcon,
  CloseIcon,
  GpsIcon,
  LocationIcon,
  PlusIcon,
  SearchIcon,
} from '../icons';

interface LocationSheetProps {
  visible: boolean;
  onClose: () => void;
  gpsLocation: UserLocation | null;
  status: LocationStatus;
  places: SavedPlace[];
  selectedId: string;
  onSelect: (id: string) => void;
  onAdd: (city: City) => void;
  onRemove: (id: string) => void;
}

/** Bulunulan konum ve kayıtlı şehirler arasında geçiş; yeni şehir ekleme */
export function LocationSheet({
  visible,
  onClose,
  gpsLocation,
  status,
  places,
  selectedId,
  onSelect,
  onAdd,
  onRemove,
}: LocationSheetProps) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'list' | 'add'>('list');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!visible) {
      setMode('list');
      setQuery('');
    }
  }, [visible]);

  const countryName = (code: string) => t.countries[code] ?? code;

  const results = useMemo(
    () =>
      mode === 'add'
        ? searchCities(
            query,
            code => t.countries[code] ?? code,
            new Set(places.map(p => p.id)),
          )
        : [],
    [mode, query, places, t],
  );

  const currentHint = () => {
    if (status === 'denied') {
      return t.places.denied;
    }
    if (gpsLocation && gpsLocation.source !== 'default') {
      return t.places.currentHint(
        formatPlaceName(gpsLocation.city, gpsLocation.countryCode, t),
      );
    }
    return status === 'locating' ? t.places.locating : t.places.unavailable;
  };

  const choose = (id: string) => {
    onSelect(id);
    onClose();
  };

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={mode === 'add' ? t.places.addTitle : t.places.title}
      closeLabel={t.settings.close}
    >
      {mode === 'list' ? (
        <>
          <View style={styles.card}>
            <PlaceRow
              icon={<GpsIcon color={colors.accent} />}
              label={t.places.current}
              hint={currentHint()}
              selected={selectedId === CURRENT_PLACE_ID}
              onPress={() => choose(CURRENT_PLACE_ID)}
            />
          </View>

          <Text style={styles.sectionTitle}>{t.places.saved}</Text>
          <View style={styles.card}>
            {places.length === 0 ? (
              <Text style={styles.empty}>{t.places.empty}</Text>
            ) : (
              places.map((place, index) => (
                <PlaceRow
                  key={place.id}
                  icon={<LocationIcon size={20} color={colors.icon} />}
                  label={place.name}
                  hint={countryName(place.countryCode)}
                  selected={selectedId === place.id}
                  onPress={() => choose(place.id)}
                  onRemove={() => onRemove(place.id)}
                  removeLabel={t.places.remove(place.name)}
                  divider={index > 0}
                />
              ))
            )}
          </View>

          <Pressable
            style={styles.addButton}
            onPress={() => setMode('add')}
            accessibilityRole="button"
          >
            <PlusIcon color={colors.white} />
            <Text style={styles.addText}>{t.places.add}</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Pressable
            style={styles.back}
            onPress={() => setMode('list')}
            accessibilityRole="button"
            hitSlop={8}
          >
            <ChevronIcon direction="left" size={16} color={colors.accent} />
            <Text style={styles.backText}>{t.places.back}</Text>
          </Pressable>
          <View style={styles.search}>
            <SearchIcon color={colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={t.places.searchPlaceholder}
              placeholderTextColor={colors.textMuted}
              style={styles.searchInput}
              autoFocus
              autoCorrect={false}
              returnKeyType="search"
              accessibilityLabel={t.places.searchPlaceholder}
            />
          </View>
          <View style={styles.card}>
            {results.length === 0 ? (
              <Text style={styles.empty}>{t.places.noResults}</Text>
            ) : (
              results.map((city, index) => (
                <Pressable
                  key={placeId(city)}
                  style={[styles.row, index > 0 && styles.divider]}
                  onPress={() => {
                    onAdd(city);
                    onClose();
                  }}
                  accessibilityRole="button"
                >
                  <View style={styles.rowText}>
                    <Text style={styles.rowLabel}>{city.name}</Text>
                    <Text style={styles.hint}>
                      {countryName(city.countryCode)}
                    </Text>
                  </View>
                  <PlusIcon size={16} color={colors.accent} />
                </Pressable>
              ))
            )}
          </View>
        </>
      )}
    </BottomSheet>
  );
}

function PlaceRow({
  icon,
  label,
  hint,
  selected,
  onPress,
  onRemove,
  removeLabel,
  divider,
}: {
  icon: React.ReactNode;
  label: string;
  hint?: string;
  selected: boolean;
  onPress: () => void;
  onRemove?: () => void;
  removeLabel?: string;
  divider?: boolean;
}) {
  return (
    <View style={[styles.row, divider && styles.divider]}>
      <Pressable
        style={styles.rowMain}
        onPress={onPress}
        accessibilityRole="radio"
        accessibilityState={{ selected }}
      >
        <View style={styles.rowIcon}>{icon}</View>
        <View style={styles.rowText}>
          <Text
            style={[styles.rowLabel, selected && styles.rowLabelSelected]}
            numberOfLines={1}
          >
            {label}
          </Text>
          {hint ? (
            <Text style={styles.hint} numberOfLines={1}>
              {hint}
            </Text>
          ) : null}
        </View>
        <View style={[styles.radio, selected && styles.radioSelected]}>
          {selected && <View style={styles.radioDot} />}
        </View>
      </Pressable>
      {onRemove ? (
        <Pressable
          onPress={onRemove}
          hitSlop={10}
          style={styles.remove}
          accessibilityRole="button"
          accessibilityLabel={removeLabel}
        >
          <CloseIcon size={14} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    ...typography.small,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  rowMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.row,
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    ...typography.body,
    color: colors.text,
  },
  rowLabelSelected: {
    color: colors.accent,
    fontWeight: '600',
  },
  hint: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.accent,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
  },
  remove: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.row,
  },
  empty: {
    ...typography.caption,
    color: colors.textMuted,
    paddingVertical: spacing.lg,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    paddingVertical: spacing.md + 2,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  addText: {
    ...typography.body,
    color: colors.white,
    fontWeight: '600',
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  backText: {
    ...typography.body,
    color: colors.accent,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    paddingVertical: spacing.md,
  },
});
