# Troubleshooting Guide - Smart Crop Advisory System

Solutions to common issues you might encounter.

## Development Issues

### Port 3000 Already In Use

**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solutions**:
```bash
# Option 1: Use different port
pnpm dev -- -p 3001

# Option 2: Kill process on port 3000 (Linux/Mac)
lsof -ti:3000 | xargs kill -9

# Option 3: Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

### Build Fails

**Error**: `Build failed - unexpected token`

**Solutions**:
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Rebuild
pnpm build
```

**If TypeScript errors**:
```bash
# Check TypeScript config
npx tsc --noEmit

# Fix types
pnpm add -D @types/node
```

---

### Module Not Found

**Error**: `Module not found: Can't resolve '@/components/...`

**Solution**: Check import path
```typescript
// ❌ Wrong
import Component from './components/Component';

// ✅ Correct
import Component from '@/components/Component';
```

**Verify `tsconfig.json` has path aliases**:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

---

### Hot Reload Not Working

**Issue**: Changes not reflecting immediately

**Solutions**:
```bash
# Clear cache and restart
rm -rf .next
pnpm dev

# Check file permissions
# On Mac/Linux:
chmod 644 app/page.tsx

# Hard refresh browser
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

---

## Database Issues

### MongoDB Connection Error

**Error**: `MongoServerSelectionError: connect ECONNREFUSED`

**Solutions**:

1. **Check Connection String**
   ```bash
   # Verify .env.local has MONGODB_URI
   cat .env.local | grep MONGODB_URI
   ```

2. **MongoDB Atlas Setup**
   - Go to mongodb.com/cloud/atlas
   - Create free cluster
   - Get connection string
   - Update IP whitelist to `0.0.0.0/0` (or your IP)

3. **Connection String Format**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority
   ```

4. **Test Connection**
   ```bash
   node -e "
   const url = process.env.MONGODB_URI;
   console.log('Testing:', url.substring(0, 50) + '...');
   "
   ```

---

### Database Not Saving Data

**Issue**: No data persistence despite no errors

**Solutions**:

1. **Check if MongoDB is connected**
   ```typescript
   // Add to route handler
   await dbConnect();
   const count = await Model.countDocuments();
   console.log('Collections exist:', count);
   ```

2. **Verify collection names match**
   ```typescript
   // In models
   { collection: 'cropRecommendations' }  // Must match
   ```

3. **Check document validation**
   ```bash
   # Verify data saved in MongoDB Atlas
   - Open Collections tab
   - Check if documents are there
   ```

---

### Mongoose Model Errors

**Error**: `Cannot read property 'find' of undefined`

**Solutions**:
```typescript
// ❌ Wrong
const result = CropRecommendation.find();

// ✅ Correct - Need to await
await dbConnect();
const result = await CropRecommendation.find();
```

---

## API Issues

### API Returns 500 Error

**Error**: `Internal server error`

**Solutions**:
1. Check server logs
   ```bash
   pnpm dev  # Look at console output
   ```

2. Verify request format
   ```bash
   # Test API manually
   curl -X POST http://localhost:3000/api/crops/recommend \
     -H "Content-Type: application/json" \
     -d '{"nitrogen":50,...}'
   ```

3. Check request validation
   ```typescript
   // Ensure all required fields are present
   const { nitrogen, phosphorus, ... } = body;
   if (!nitrogen) return error;
   ```

---

### CORS Errors

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solutions**:
```typescript
// Next.js handles CORS automatically for same-origin
// If cross-origin needed:

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

export function OPTIONS() {
  return new Response(null, { headers });
}
```

---

### Timeout Errors

**Error**: `Request timeout after 30s`

**Solutions**:
1. Optimize database queries
   ```typescript
   // Add indexes in MongoDB
   db.cropRecommendations.createIndex({ createdAt: -1 });
   ```

2. Reduce query complexity
   ```typescript
   // ❌ Slow
   const data = await Model.find().populate('deeply_nested');
   
   // ✅ Fast
   const data = await Model.find().select('field1 field2');
   ```

---

## Frontend Issues

### Chart Not Displaying

**Error**: Chart appears blank

**Solutions**:
1. Check data format
   ```typescript
   // Recharts needs: [{ key: value, key: value }, ...]
   const data = predictions.map(p => ({
     date: p.date,
     predictedPrice: p.price
   }));
   ```

2. Verify container height
   ```tsx
   <ResponsiveContainer width="100%" height={300}>
     <LineChart data={data}>
       {/* Chart code */}
     </LineChart>
   </ResponsiveContainer>
   ```

3. Check Recharts dependency
   ```bash
   pnpm ls recharts  # Should show version
   pnpm add recharts  # Reinstall if missing
   ```

---

### Image Upload Not Working

**Issue**: Images not uploading or preview not showing

**Solutions**:
1. Check file input
   ```tsx
   <input
     type="file"
     accept="image/*"  // ← Required
     onChange={handleFileSelect}
   />
   ```

2. Verify FileReader API
   ```typescript
   const reader = new FileReader();
   reader.onload = (e) => {
     setPreview(e.target?.result as string);
   };
   reader.readAsDataURL(file);
   ```

3. Check CORS for images (if external)
   ```tsx
   <img
     src={preview}
     crossOrigin="anonymous"  // ← Add if needed
   />
   ```

---

### Sidebar Mobile Issues

**Issue**: Sidebar not collapsing on mobile

**Solutions**:
1. Clear browser cache
   ```
   Dev Tools → Network tab → Disable cache → Reload
   ```

2. Check responsive class
   ```tsx
   // Verify these classes exist:
   className={`md:hidden`}  // Mobile only
   className={`md:relative`}  // Desktop relative
   ```

3. Test viewport
   ```bash
   # Use DevTools mobile emulation
   F12 → Toggle Device Toolbar → Select device
   ```

---

## Performance Issues

### Slow Loading

**Solutions**:

1. Check Network tab
   ```
   Dev Tools → Network → Filter by XHR
   Look for slow requests
   ```

2. Enable Chrome Performance
   ```
   Dev Tools → Performance → Record → Analyze
   ```

3. Optimize queries
   ```typescript
   // Add pagination
   const limit = 10;
   const skip = (page - 1) * limit;
   const results = await Model.find().skip(skip).limit(limit);
   ```

---

### High Memory Usage

**Solutions**:
1. Check for memory leaks
   ```bash
   node --max-old-space-size=4096 node_modules/.bin/next dev
   ```

2. Optimize state
   ```typescript
   // ❌ Large state
   const [allData, setAllData] = useState([]);
   
   // ✅ Paginated state
   const [currentPage, setCurrentPage] = useState(0);
   ```

---

## Styling Issues

### Dark Theme Not Applied

**Issue**: Light theme showing despite `dark` class

**Solutions**:
1. Check layout
   ```tsx
   // Ensure html has dark class
   <html className="dark">
   ```

2. Verify Tailwind config
   ```typescript
   const config = {
     darkMode: 'selector',  // ← Required
   };
   ```

3. Force dark mode
   ```typescript
   // In browser DevTools
   document.documentElement.classList.add('dark');
   ```

---

### Colors Look Wrong

**Issue**: Colors not matching design

**Solutions**:
1. Check CSS variables
   ```bash
   # In Dev Tools → Console
   getComputedStyle(document.documentElement)
       .getPropertyValue('--primary')
   ```

2. Verify globals.css
   ```css
   :root {
     --primary: oklch(0.45 0.12 142);
   }
   ```

3. Clear cache
   ```bash
   # Hard refresh
   Ctrl+Shift+Delete (Open cache settings)
   ```

---

## API Integration Issues

### OpenWeather API Not Working

**Issue**: Weather returns mock data despite key

**Solutions**:
1. Verify API key
   ```bash
   # Check .env.local
   echo $WEATHER_API_KEY
   ```

2. Test API directly
   ```bash
   curl "https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=YOUR_KEY&units=metric"
   ```

3. Check API quota
   - Visit OpenWeather account
   - Check usage statistics
   - Verify account is active

---

### Gemini API (Chatbot) Errors

**Issue**: Chatbot returns errors

**Solutions**:
1. Get API key
   - Go to makersuite.google.com/app/apikey
   - Create new API key
   - Add to .env.local

2. Test API
   ```bash
   curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_KEY
   ```

---

## Deployment Issues

### Vercel Deployment Failed

**Error**: Build failed on Vercel

**Solutions**:
1. Check build logs
   - Go to Vercel dashboard
   - Click project
   - View "Deployments" tab
   - Click failed deploy
   - Read error message

2. Test locally first
   ```bash
   pnpm build  # Must succeed locally
   pnpm start
   ```

3. Common issues
   - Missing env vars
   - TypeScript errors
   - Dependency conflicts

---

### Environment Variables Not Set

**Error**: `process.env.API_KEY is undefined`

**Solutions**:
1. Add to Vercel
   - Dashboard → Settings → Environment Variables
   - Add key-value pairs
   - Redeploy

2. Verify in code
   ```bash
   # Check what's available
   Object.keys(process.env).filter(k => k.startsWith('NEXT'))
   ```

---

## Debug Logging

### Add Debug Statements

```typescript
// Add to services
console.log('[v0] Starting operation...');
console.log('[v0] Input data:', data);
console.log('[v0] Result:', result);

// Add to components
console.log('[v0] Component rendered');
console.log('[v0] State updated:', state);
```

### View Logs

```bash
# Development
pnpm dev  # Logs in terminal

# Production (Vercel)
# Go to dashboard → Logs section
```

---

## Getting Help

### Check Documentation
1. [README.md](./README.md) - Overview
2. [QUICKSTART.md](./QUICKSTART.md) - Getting started
3. [FEATURES.md](./FEATURES.md) - Feature details
4. [IMPLEMENTATION.md](./IMPLEMENTATION.md) - Architecture

### Useful Links
- [Next.js Docs](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Recharts](https://recharts.org)

### Debug Tools
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [MongoDB Compass](https://www.mongodb.com/products/compass)
- [Postman](https://www.postman.com/) - API testing
- [VS Code Debugger](https://code.visualstudio.com/docs/editor/debugging)

---

## Common Error Messages & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `Cannot find module` | Wrong import path | Check path aliases in tsconfig.json |
| `EADDRINUSE` | Port in use | Use different port with `-p` flag |
| `MongoServerSelectionError` | DB not connected | Check MongoDB URI and network access |
| `TypeError: Cannot read property` | Null reference | Add null checks and optional chaining |
| `CORS error` | Cross-origin request | Add CORS headers or use same origin |
| `Memory limit exceeded` | Too much data | Implement pagination or filtering |
| `timeout` | Slow response | Optimize queries and add indexes |

---

Still stuck? Check the implementation comments in the code - they often have helpful context!

**Happy debugging! 🐛**
