import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  facilityLogo: Yup.array()
    .nullable()
    .test(
      'fileType',
      'Unsupported file format. Only JPG, PNG, SVG are allowed',
      (files) =>
        !files ||
        files.length === 0 ||
        ['image/jpeg', 'image/png', 'image/svg+xml'].includes(files[0].type),
    )
    .test(
      'fileSize',
      'File size must be less than or equal to 5MB',
      (files) =>
        !files || files.length === 0 || files[0].size <= 5 * 1024 * 1024,
    ),
  faviconImage: Yup.array()
    .nullable()
    .test(
      'fileType',
      'Unsupported file format. Only JPG, PNG, SVG are allowed',
      (files) =>
        !files ||
        files.length === 0 ||
        ['image/jpeg', 'image/png', 'image/svg+xml'].includes(files[0].type),
    )
    .test(
      'fileSize',
      'File size must be less than or equal to 5MB',
      (files) =>
        !files || files.length === 0 || files[0].size <= 5 * 1024 * 1024,
    ),
  borderRadius: Yup.number()
    .transform((value, originalValue) => (originalValue === '' ? 0 : value))
    .min(0, 'Border radius must be greater than or equal to 0')
    .notRequired(),

  borderWidth: Yup.number()
    .transform((value, originalValue) => (originalValue === '' ? 0 : value))
    .min(0, 'Border width must be greater than or equal to 0')
    .notRequired(),

  landingLogo: Yup.array()
    .nullable()
    .test(
      'fileType',
      'Unsupported file format. Only JPG, PNG, SVG are allowed',
      (files) =>
        !files ||
        files.length === 0 ||
        ['image/jpeg', 'image/png', 'image/svg+xml'].includes(files[0].type),
    )
    .test(
      'fileSize',
      'File size must be less than or equal to 5MB',
      (files) =>
        !files || files.length === 0 || files[0].size <= 5 * 1024 * 1024,
    ),
});
