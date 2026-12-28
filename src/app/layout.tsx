import { ReactNode } from "react";
import "@/@core/application/style/global.css";

type Props = {
  children: ReactNode;
};

const RootLayout = ({ children }: Props) => children;

export default RootLayout;
