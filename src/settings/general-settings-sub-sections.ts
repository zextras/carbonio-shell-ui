/*
 * SPDX-FileCopyrightText: 2022 Zextras <https://www.zextras.com>
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 */
import { useMemo } from 'react';

import type { TFunction } from 'i18next';
import { compact } from 'lodash';
import { useTranslation } from 'react-i18next';

import { useUserSettings } from '../store/account';
import { useIsCarbonioCE } from '../store/login/hooks';
import type { SettingsSubSection } from '../types/apps';

export const appearanceSubSection = (t: TFunction): SettingsSubSection => ({
	label: t('settings.general.appearance', 'Appearance'),
	id: 'appearance'
});
export const languageSubSection = (t: TFunction): SettingsSubSection => ({
	label: t('settings.timezone_and_language', 'Language'),
	id: 'language'
});
export const outOfOfficeSubSection = (t: TFunction): SettingsSubSection => ({
	label: t('settings.out_of_office.headings.settings_label', 'Out of Office Settings'),
	id: 'out_of_office'
});
export const searchPrefsSubSection = (t: TFunction): SettingsSubSection => ({
	label: t('search.app', 'Search'),
	id: 'search_prefs'
});
export const privacySubSection = (t: TFunction): SettingsSubSection => ({
	label: t('settings.general.privacy', 'Privacy'),
	id: 'privacy-settings'
});

export const useSettingsSubSections = (): SettingsSubSection[] => {
	const [t] = useTranslation();
	const isCarbonioCE = useIsCarbonioCE();
	const userSettings = useUserSettings();

	return useMemo(() => {
		const subSections = [
			appearanceSubSection(t),
			languageSubSection(t),
			userSettings.attrs.zimbraFeatureOutOfOfficeReplyEnabled !== 'FALSE'
				? outOfOfficeSubSection(t)
				: undefined,
			searchPrefsSubSection(t)
		];

		if (isCarbonioCE) {
			subSections.push(privacySubSection(t));
		}

		return compact(subSections);
	}, [isCarbonioCE, t, userSettings.attrs.zimbraFeatureOutOfOfficeReplyEnabled]);
};
