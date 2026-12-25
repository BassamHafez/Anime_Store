import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageBanner from "../UI/PageBanner";
import MainTitle from "../UI/MainTitle";
import Reveal from "../UI/Reveal";
import Button from "../UI/Button";
import ProductItem from "../Home/HomeContent/ProductItem";
import {
  ANIME_TYPES,
  DUMMY_PRODUCTS,
  PRODUCT_CATEGORIES,
} from "../../data/products";
import style from "./Store.module.css";

const Store = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const category = searchParams.get("category") || "all";
  const anime = searchParams.get("anime") || "all";

  const filteredProducts = useMemo(() => {
    const matches = DUMMY_PRODUCTS.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesAnime =
        anime === "all" || product.anime === anime || product.anime === "all";
      const matchesQuery = product.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      return matchesCategory && matchesAnime && matchesQuery;
    });

    const sorted = [...matches];
    if (sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [category, anime, query, sort]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const clearFilters = () => {
    setQuery("");
    setSort("featured");
    setSearchParams({});
  };

  const hasActiveFilters =
    query.trim() !== "" || category !== "all" || anime !== "all" || sort !== "featured";

  return (
    <>
      <PageBanner
        title="Store"
        subtitle="Figures, bags, apparel, stickers, box sets, and mystery boxes"
      />
      <section className="my-5">
        <Reveal>
          <MainTitle name="Find your next piece" />
        </Reveal>
        <div className="container">
          <div className={style.chips}>
            <button
              type="button"
              className={category === "all" ? style.chipActive : style.chip}
              onClick={() => updateFilter("category", "all")}
            >
              All
            </button>
            {PRODUCT_CATEGORIES.map((item) => (
              <button
                type="button"
                key={item.id}
                className={category === item.id ? style.chipActive : style.chip}
                onClick={() => updateFilter("category", item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className={style.toolbar}>
            <label className={style.field}>
              <span>Search</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
              />
            </label>
            <label className={style.field}>
              <span>Anime</span>
              <select
                value={anime}
                onChange={(event) => updateFilter("anime", event.target.value)}
              >
                <option value="all">All anime</option>
                {ANIME_TYPES.filter((item) => item.id !== "all").map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <label className={style.field}>
              <span>Sort</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
          <div className={style.metaRow}>
            <p>
              {filteredProducts.length} product
              {filteredProducts.length === 1 ? "" : "s"}
            </p>
            {hasActiveFilters && (
              <button type="button" className={style.clear} onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        </div>
        <div className="container-fluid">
          {filteredProducts.length === 0 ? (
            <div className={style.empty}>
              <h3>No products match this filter yet.</h3>
              <p>Try another search, or reset the filters to see the full store.</p>
              <Button name="Show all products" onClick={clearFilters} />
            </div>
          ) : (
            <div className="row">
              {filteredProducts.map((product, index) => (
                <ProductItem
                  key={product.id}
                  id={product.id}
                  product={product}
                  delay={(index % 6) * 60}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Store;
