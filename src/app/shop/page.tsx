"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import ProductCatalog from "@/components/ecommerce/productCatalog/ProductCatalog";
import { useProductCatalog } from "@/hooks/useProductCatalog";
import { useState } from "react";

export default function ShopPage() {
    const [cartOpen, setCartOpen] = useState(false);
    const {
        products,
        isLoading,
        search,
        setSearch,
        filters,
    } = useProductCatalog({ basePath: "/shop" });

    if (isLoading) {
        return (
            <ThemeProvider
                defaultButtonVariant="text-stagger"
                defaultTextAnimation="reveal-blur"
                borderRadius="sharp"
                contentWidth="mediumSmall"
                sizing="mediumSizeLargeTitles"
                background="noiseDiagonalGradient"
                cardStyle="glass-elevated"
                primaryButtonStyle="double-inset"
                secondaryButtonStyle="radial-glow"
                headingFontWeight="bold"
            >
                <ReactLenis root>
                    <div id="navbar" data-section="navbar">
                        <NavbarStyleApple
                            brandName="Denver Auto Detailing"
                            navItems={[
                                {"name":"Home","id":"/"},
                                {"name":"Services","id":"services"},
                                {"name":"Portfolio","id":"portfolio"},
                                {"name":"Pricing","id":"pricing"},
                                {"name":"Testimonials","id":"testimonials"},
                                {"name":"Contact","id":"contact"},
                                {"name":"Shop","id":"/shop"}
                            ]}
                            button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                        />
                    </div>
                    <main className="min-h-screen flex items-center justify-center pt-20">
                        <p className="text-foreground">Loading products...</p>
                    </main>
                    <div id="footer" data-section="footer">
                        <FooterLogoEmphasis
                            logoText="Denver Auto Detailing"
                            columns={[
                                {"items":[{"label":"Services","href":"services"},{"label":"Pricing","href":"pricing"},{"label":"Portfolio","href":"portfolio"}]},
                                {"items":[{"label":"About Us","href":"about"},{"label":"Testimonials","href":"testimonials"},{"label":"FAQ","href":"faq"}]},
                                {"items":[{"label":"Contact","href":"contact"},{"label":"Book Now","href":"contact"},{"label":"Service Area","href":"contact"}]}
                            ]}
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider
            defaultButtonVariant="text-stagger"
            defaultTextAnimation="reveal-blur"
            borderRadius="sharp"
            contentWidth="mediumSmall"
            sizing="mediumSizeLargeTitles"
            background="noiseDiagonalGradient"
            cardStyle="glass-elevated"
            primaryButtonStyle="double-inset"
            secondaryButtonStyle="radial-glow"
            headingFontWeight="bold"
        >
            <ReactLenis root>
                <div id="navbar" data-section="navbar">
                    <NavbarStyleApple
                        brandName="Denver Auto Detailing"
                        navItems={[
                            {"name":"Home","id":"/"},
                            {"name":"Services","id":"services"},
                            {"name":"Portfolio","id":"portfolio"},
                            {"name":"Pricing","id":"pricing"},
                            {"name":"Testimonials","id":"testimonials"},
                            {"name":"Contact","id":"contact"},
                            {"name":"Shop","id":"/shop"}
                        ]}
                        button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                    />
                </div>
                <div id="productCatalog" data-section="productCatalog">
                    <ProductCatalog
                        layout="page"
                        products={products}
                        searchValue={search}
                        onSearchChange={setSearch}
                        searchPlaceholder="Search products..."
                        filters={filters}
                        emptyMessage="No products found"
                    />
                </div>
                <div id="footer" data-section="footer">
                    <FooterLogoEmphasis
                        logoText="Denver Auto Detailing"
                        columns={[
                            {"items":[{"label":"Services","href":"services"},{"label":"Pricing","href":"pricing"},{"label":"Portfolio","href":"portfolio"}]},
                            {"items":[{"label":"About Us","href":"about"},{"label":"Testimonials","href":"testimonials"},{"label":"FAQ","href":"faq"}]},
                            {"items":[{"label":"Contact","href":"contact"},{"label":"Book Now","href":"contact"},{"label":"Service Area","href":"contact"}]}
                        ]}
                    />
                </div>
            </ReactLenis>
        </ThemeProvider>
    );
}