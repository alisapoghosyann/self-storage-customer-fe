export interface IValues {
  fontFamily?: string;
  bgColor?: string;
  type?: string;
  borderRadius?: string;
  shadow?: string;
  borderWidth?: string;
  borderColor?: string;
  borderBottomRadius?: string;
  textColor?: string;
  badgeBgColor?: string;
  cardBorder?: string;
  testimonialsRate?: number;
  rateNumber?: number;
  style?: React.CSSProperties;
}

export interface IDataItem {
  Icon: React.FC;
  title: string;
  subtitle: string;
}

export interface IPackageUnitData {
  id: number;
  text: string;
}
