import { AppTheme } from '@/features/Settings/constants';
import { ApplicationTheme } from '@/__generated__/graphql';

export const getThemeMetadata = (theme: AppTheme): ApplicationTheme => {
  switch (theme) {
    case 'light':
      return ApplicationTheme.Light;

    case 'dark':
      return ApplicationTheme.Dark;

    case 'ocean':
      return ApplicationTheme.Ocean;

    default:
      return ApplicationTheme.Light;
  }
};

export const getThemeMetadataFromApi = (theme: ApplicationTheme): AppTheme => {
  switch (theme) {
    case ApplicationTheme.Light:
      return 'light';

    case ApplicationTheme.Dark:
      return 'dark';

    case ApplicationTheme.Ocean:
      return 'ocean';

    default:
      return 'light';
  }
};
