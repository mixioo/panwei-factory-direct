
-- 1. Tables Creation
CREATE TABLE IF NOT EXISTS public.factories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    country TEXT DEFAULT 'China',
    city TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    description TEXT,
    tags TEXT[] DEFAULT '{}',
    verified BOOLEAN DEFAULT false,
    patent_owner BOOLEAN DEFAULT false,
    video_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    factory_id UUID REFERENCES public.factories(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price_range TEXT,
    moq TEXT,
    images TEXT[] DEFAULT '{}',
    specs JSONB DEFAULT '{}',
    patent_files TEXT[] DEFAULT '{}',
    is_panwei BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    country TEXT DEFAULT 'Nigeria',
    whatsapp TEXT NOT NULL,
    email TEXT,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    quantity TEXT,
    budget TEXT,
    message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. RLS Policies
ALTER TABLE public.factories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Anonymous/Public access: Read-only for Factories & Products
CREATE POLICY "Allow public read-only for factories" ON public.factories FOR SELECT USING (true);
CREATE POLICY "Allow public read-only for products" ON public.products FOR SELECT USING (true);

-- Anonymous/Public access: Insert-only for Leads
CREATE POLICY "Allow public insert for leads" ON public.leads FOR INSERT WITH CHECK (true);

-- Admin Access: Full control (Assuming admin is authenticated)
CREATE POLICY "Allow admin full access to factories" ON public.factories FOR ALL TO authenticated USING (auth.role() = 'authenticated');
CREATE POLICY "Allow admin full access to products" ON public.products FOR ALL TO authenticated USING (auth.role() = 'authenticated');
CREATE POLICY "Allow admin full access to leads" ON public.leads FOR ALL TO authenticated USING (auth.role() = 'authenticated');

-- 3. Storage Buckets (Optional: Run in Supabase Dashboard)
-- insert into storage.buckets (id, name, public) values ('images', 'images', true);
-- insert into storage.buckets (id, name, public) values ('documents', 'documents', true);
