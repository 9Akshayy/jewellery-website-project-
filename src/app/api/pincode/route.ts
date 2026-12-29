import { NextResponse } from "next/server";

export interface PincodeSuggestion {
  pincode: string;
  officeName: string;
  area: string;
  city: string;
  district: string;
  state: string;
  deliveryWindow: string;
  expressEligible: boolean;
  codAvailable: boolean;
}

const EXPRESS_PREFIXES = new Set([
  "11", "12", "20", "30", "38", "40", "41", "50", "56", "60", "70",
]);

const FALLBACK_BY_PREFIX: Record<string, { city: string; district: string; state: string; area: string }> = {
  "40": { area: "Fort / Bandra / Andheri", city: "Mumbai", district: "Mumbai", state: "Maharashtra" },
  "41": { area: "Baner / Koregaon Park / Shivajinagar", city: "Pune", district: "Pune", state: "Maharashtra" },
  "11": { area: "Connaught Place / South Delhi", city: "New Delhi", district: "New Delhi", state: "Delhi" },
  "12": { area: "DLF Cyber City / Sector 29", city: "Gurugram", district: "Gurugram", state: "Haryana" },
  "20": { area: "Sector 18 / Noida City", city: "Noida", district: "Gautam Buddha Nagar", state: "Uttar Pradesh" },
  "56": { area: "Indiranagar / Koramangala / MG Road", city: "Bengaluru", district: "Bengaluru Urban", state: "Karnataka" },
  "50": { area: "Banjara Hills / Jubilee Hills", city: "Hyderabad", district: "Hyderabad", state: "Telangana" },
  "60": { area: "T. Nagar / Adyar / Anna Nagar", city: "Chennai", district: "Chennai", state: "Tamil Nadu" },
  "70": { area: "Park Street / Salt Lake", city: "Kolkata", district: "Kolkata", state: "West Bengal" },
  "38": { area: "Navrangpura / SG Highway", city: "Ahmedabad", district: "Ahmedabad", state: "Gujarat" },
  "30": { area: "C-Scheme / Vaishali Nagar", city: "Jaipur", district: "Jaipur", state: "Rajasthan" },
  "44": { area: "Dharampeth / Sitabuldi", city: "Nagpur", district: "Nagpur", state: "Maharashtra" },
  "42": { area: "College Road / Gangapur Road", city: "Nashik", district: "Nashik", state: "Maharashtra" },
  "39": { area: "Vesu / Athwalines", city: "Surat", district: "Surat", state: "Gujarat" },
  "45": { area: "Vijay Nagar / Palasia", city: "Indore", district: "Indore", state: "Madhya Pradesh" },
};

function enrichSuggestion(
  pincode: string,
  officeName: string,
  city: string,
  district: string,
  state: string
): PincodeSuggestion {
  const express = EXPRESS_PREFIXES.has(pincode.slice(0, 2));
  return {
    pincode,
    officeName,
    area: officeName,
    city: city || district,
    district,
    state,
    deliveryWindow: express
      ? "Express Insured Delivery in 2–4 business days (dispatches within 24 hrs)"
      : "Standard Insured Delivery in 4–7 business days via BlueDart / Delhivery",
    expressEligible: express,
    codAvailable: true,
  };
}

function buildFallbackForPin(pin: string): PincodeSuggestion[] {
  const match = FALLBACK_BY_PREFIX[pin.slice(0, 2)];
  if (!match) {
    return [
      enrichSuggestion(pin, `Zone ${pin}`, "India", "Serviceable District", "India"),
    ];
  }
  return [
    enrichSuggestion(pin, match.area, match.city, match.district, match.state),
  ];
}

function buildFallbackForQuery(q: string): PincodeSuggestion[] {
  const needle = q.toLowerCase();
  const out: PincodeSuggestion[] = [];
  for (const [prefix, info] of Object.entries(FALLBACK_BY_PREFIX)) {
    const hay = `${info.area} ${info.city} ${info.district} ${info.state}`.toLowerCase();
    if (hay.includes(needle)) {
      out.push(
        enrichSuggestion(`${prefix}0001`, info.area, info.city, info.district, info.state)
      );
    }
  }
  return out;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const rawPin = (searchParams.get("pin") ?? "").replace(/\D/g, "").slice(0, 6);
  const rawQuery = (searchParams.get("q") ?? "").trim();

  if (rawPin) {
    if (rawPin.length !== 6) {
      return NextResponse.json(
        { error: "Please enter a valid 6-digit Indian PIN code." },
        { status: 400 }
      );
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(`https://api.postalpincode.in/pincode/${rawPin}`, {
        signal: controller.signal,
        next: { revalidate: 86400 },
      });
      clearTimeout(timeout);

      if (res.ok) {
        const json = (await res.json()) as {
          Status?: string;
          PostOffice?: {
            Name?: string;
            Block?: string;
            District?: string;
            State?: string;
            Pincode?: string;
          }[];
        }[];

        const first = Array.isArray(json) ? json[0] : null;
        if (first?.Status === "Success" && Array.isArray(first.PostOffice) && first.PostOffice.length > 0) {
          const suggestions = first.PostOffice.slice(0, 8).map((po) =>
            enrichSuggestion(
              po.Pincode || rawPin,
              po.Name || po.Block || `PIN ${rawPin}`,
              po.Block && po.Block !== "NA" ? po.Block : po.District || "",
              po.District || "",
              po.State || ""
            )
          );
          return NextResponse.json({ source: "india-post", suggestions });
        }
      }
    } catch {
      /* graceful fallback below */
    }

    return NextResponse.json({
      source: "fallback",
      suggestions: buildFallbackForPin(rawPin),
    });
  }

  if (rawQuery.length >= 2) {
    // Allow searching either a 6-digit PIN or a city/locality name (case-insensitive)
    if (/^\d{6}$/.test(rawQuery)) {
      const url = new URL(req.url);
      url.searchParams.set("pin", rawQuery);
      return GET(new Request(url.toString()));
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(
        `https://api.postalpincode.in/postoffice/${encodeURIComponent(rawQuery)}`,
        {
          signal: controller.signal,
          next: { revalidate: 86400 },
        }
      );
      clearTimeout(timeout);

      if (res.ok) {
        const json = (await res.json()) as {
          Status?: string;
          PostOffice?: {
            Name?: string;
            Block?: string;
            District?: string;
            State?: string;
            Pincode?: string;
          }[];
        }[];
        const first = Array.isArray(json) ? json[0] : null;
        if (first?.Status === "Success" && Array.isArray(first.PostOffice) && first.PostOffice.length > 0) {
          const seen = new Set<string>();
          const suggestions: PincodeSuggestion[] = [];
          for (const po of first.PostOffice) {
            const key = `${po.Pincode}-${po.Name}`;
            if (seen.has(key) || !po.Pincode) continue;
            seen.add(key);
            suggestions.push(
              enrichSuggestion(
                po.Pincode,
                po.Name || po.District || rawQuery,
                po.District || po.Block || rawQuery,
                po.District || "",
                po.State || ""
              )
            );
            if (suggestions.length >= 8) break;
          }
          return NextResponse.json({ source: "india-post", suggestions });
        }
      }
    } catch {
      /* fallback below */
    }

    return NextResponse.json({
      source: "fallback",
      suggestions: buildFallbackForQuery(rawQuery),
    });
  }

  return NextResponse.json({ suggestions: [] });
}
