"use client";

import { useState } from "react";
import Link from "next/link";
import ProductMock from "@/components/v2/ProductMock";
import { ArrowRight, CHAT_URL, CheckList } from "@/components/v2/ui";
import { PRODUCTS } from "@/lib/products";

import r from "./Reel.module.css";

export default function ProductTabs() {
  const [index, setIndex] = useState(0);
  const active = PRODUCTS[index];
  return (
    <>
      <div role="tablist" aria-label="Broll AI products" className={r.tabs}>
        {PRODUCTS.map((p,i) => (
          <button key={p.kind} role="tab" id={`tab-${p.kind}`} tabIndex={i === index ? 0 : -1}
            aria-controls="product-panel" aria-selected={index === i} onClick={() => setIndex(i)}
            onKeyDown={event => {
              const keys: Record<string, number> = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: PRODUCTS.length - 1 };
              if (!(event.key in keys)) return;
              event.preventDefault();
              const next = (keys[event.key] + PRODUCTS.length) % PRODUCTS.length;
              setIndex(next);
              document.getElementById(`tab-${PRODUCTS[next].kind}`)?.focus();
            }}>
            {p.short}
          </button>
        ))}
      </div>
      <div id="product-panel" role="tabpanel" aria-labelledby={`tab-${active.kind}`} className={r.panel}>
        <div key={active.kind}>
          <span>{active.platform} · {active.status}</span>
          <h3>{active.name}</h3>
          <p>{active.desc}</p>
          <CheckList items={active.bullets} />
          <div className={r.actions}>
            {active.live && active.kind !== "chat"
              ? <Link href={`/product#${active.kind}`} className="btn btn-primary">Download <ArrowRight /></Link>
              : <a href={CHAT_URL} className="btn btn-primary">Open Chat <ArrowRight /></a>}
            <Link href="/product#compare" className={r.link}>Compare products <span>↗</span></Link>
          </div>
        </div>
        <div className={r.mock} data-reel data-kind={active.kind}>
          <ProductMock key={active.kind} kind={active.kind} />
        </div>
      </div>
    </>
  );
}
