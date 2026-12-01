import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { defaultSite, phoneTel, whatsappLink } from "./data";

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [site, setSite] = useState(defaultSite);

  useEffect(() => {
    let cancel = false;
    fetch("/api/content")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancel && data?.shop?.name) setSite(data);
      })
      .catch(() => {});
    return () => {
      cancel = true;
    };
  }, []);

  const value = useMemo(() => {
    const phone = site.shop?.phone;
    return {
      site,
      setSite,
      tel: phoneTel(phone),
      wa: (text) => whatsappLink(text, phone),
    };
  }, [site]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used inside SiteProvider");
  return value;
}
