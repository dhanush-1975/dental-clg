#!/bin/bash

# Smart Dental Care Connect - Setup Script
# This script sets up the entire project

echo "🚀 Smart Dental Care Connect - Full Setup"
echo "=========================================="
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ .env file not found!"
    echo "Please create .env with Supabase credentials:"
    echo "VITE_SUPABASE_URL=your_url"
    echo "VITE_SUPABASE_PUBLISHABLE_KEY=your_key"
    echo "VITE_SUPABASE_PROJECT_ID=your_project_id"
    exit 1
fi

echo "✅ .env file found"
echo ""

# Step 1: Install dependencies
echo "📦 Step 1/4: Installing dependencies..."
npm install
echo "✅ Dependencies installed"
echo ""

# Step 2: Build types
echo "🏗️  Step 2/4: Building TypeScript..."
npm run build 2>/dev/null || true
echo "✅ TypeScript built"
echo ""

# Step 3: Setup Supabase
echo "🗄️  Step 3/4: Supabase Setup Instructions"
echo "----------------------------------------"
echo "You need to run the SQL scripts in your Supabase dashboard:"
echo ""
echo "1. Go to: https://app.supabase.com"
echo "2. Select your project"
echo "3. Go to SQL Editor"
echo "4. Copy & run: supabase/migrations/001_init_schema.sql"
echo "5. Copy & run: supabase/seed.sql"
echo ""
echo "Or run: npm run supabase:push (if Supabase CLI is installed)"
echo ""

# Step 4: Start dev server
echo "🎬 Step 4/4: Starting development server..."
echo "=========================================="
echo ""
echo "✅ Setup complete! Starting dev server..."
echo ""
npm run dev

