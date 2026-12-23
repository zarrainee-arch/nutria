'use client';

import { useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

const fallbackFoods = [
  { id: 'f1', name: 'Nasi putih', category: 'Karbohidrat', serving: '100 g', calories: 130, protein: 2.7, carbs: 28.2, fat: 0.3 },
  { id: 'f2', name: 'Telur rebus', category: 'Protein', serving: '1 butir (50 g)', calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3 },
  { id: 'f3', name: 'Dada ayam matang', category: 'Protein', serving: '100 g', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { id: 'f4', name: 'Tempe', category: 'Protein nabati', serving: '100 g', calories: 193, protein: 20.3, carbs: 7.6, fat: 10.8 },
  { id: 'f5', name: 'Tahu putih', category: 'Protein nabati', serving: '100 g', calories: 80, protein: 10, carbs: 1.9, fat: 4.7 },
  { id: 'f6', name: 'Pisang', category: 'Buah', serving: '1 buah sedang (118 g)', calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  { id: 'f7', name: 'Bayam rebus', category: 'Sayuran', serving: '100 g', calories: 23, protein: 3, carbs: 3.8, fat: 0.3 },
  { id: 'f8', name: 'Oatmeal', category: 'Karbohidrat', serving: '40 g', calories: 152, protein: 5.3, carbs: 27.4, fat: 2.7 },
  { id: 'f9', name: 'Susu rendah lemak', category: 'Minuman', serving: '200 ml', calories: 100, protein: 7, carbs: 10, fat: 2.5 },
  { id: 'f10', name: 'Apel', category: 'Buah', serving: '1 buah sedang (182 g)', calories: 95, protein: 0.5, carbs: 25.1, fat: 0.3 },
  { id: 'f11', name: 'Ikan kembung matang', category: 'Protein', serving: '100 g', calories: 167, protein: 20, carbs: 0, fat: 9.4 },
  { id: 'f12', name: 'Ubi jalar rebus', category: 'Karbohidrat', serving: '100 g', calories: 76, protein: 1.4, carbs: 17.7, fat: 0.1 }
];

const articles = [
  { category: 'DASAR NUTRISI', read: '5 menit', title: 'Mengenal gizi seimbang dan isi piringku', excerpt: 'Panduan sederhana memahami komposisi makanan yang beragam, cukup, dan seimbang.', body: 'Gizi seimbang adalah susunan pangan sehari-hari yang mengandung zat gizi dalam jenis dan jumlah yang sesuai dengan kebutuhan tubuh. Prinsip Isi Piringku dari Kementerian Kesehatan membantu menerjemahkan pedoman tersebut ke dalam porsi sekali makan: setengah piring diisi sayur dan buah, sedangkan setengah lainnya diisi makanan pokok dan lauk pauk. Kebutuhan setiap orang dapat berbeda menurut usia, aktivitas, dan kondisi kesehatan. Karena itu, panduan porsi merupakan edukasi umum, bukan resep medis individual.' },
  { category: 'KEBIASAAN SEHAT', read: '4 menit', title: 'Cara mulai membangun kebiasaan makan sehat', excerpt: 'Perubahan kecil yang realistis bisa menjadi awal pola makan yang lebih baik.', body: 'Membangun kebiasaan makan sehat tidak harus dimulai dengan perubahan drastis. Mulailah dengan langkah yang mudah dipertahankan, seperti menambahkan sayur pada satu waktu makan, menyediakan buah sebagai camilan, dan membiasakan minum air putih. Rencanakan belanja sesuai anggaran dan pilih bahan pangan yang mudah diperoleh. Hindari aturan makan yang terlalu ketat. Konsistensi dan kecukupan gizi lebih penting daripada mengejar pola makan yang sempurna.' },
  { category: 'NUTRISI MAHASISWA', read: '6 menit', title: 'Makan bergizi dengan anggaran mahasiswa', excerpt: 'Strategi menyusun menu ekonomis dengan bahan pangan yang mudah ditemukan.', body: 'Makan bergizi dengan anggaran terbatas dapat dimulai dari bahan pangan lokal seperti telur, tempe, tahu, ikan, sayuran musiman, dan buah lokal. Susun menu berdasarkan bahan yang tersedia dan manfaatkan bahan yang sama untuk beberapa hidangan. Kombinasikan sumber karbohidrat, protein, sayur, dan buah. Perhatikan juga cara pengolahan dan ukuran porsi. Harga dan kandungan zat gizi dapat berbeda antarwilayah serta cara memasak.' },
  { category: 'FAKTA MAKANAN', read: '4 menit', title: 'Karbohidrat bukan musuh: memahami fungsinya', excerpt: 'Kenali fungsi karbohidrat dan alasan tubuh tetap membutuhkannya.', body: 'Karbohidrat merupakan salah satu sumber energi utama tubuh. Sumbernya tidak hanya nasi, tetapi juga kentang, ubi, jagung, oat, dan buah. Kualitas sumber karbohidrat perlu diperhatikan: pilih lebih sering sumber yang kaya serat dan minim proses, serta sesuaikan porsi dengan kebutuhan. Tidak ada satu jenis makanan yang otomatis baik atau buruk untuk semua orang; pola makan secara keseluruhan lebih penting.' },
  { category: 'PERENCANAAN MAKAN', read: '5 menit', title: 'Meal planning: merencanakan menu tanpa ribet', excerpt: 'Cara sederhana merencanakan makanan agar lebih teratur dan mengurangi keputusan mendadak.', body: 'Meal planning adalah proses merencanakan makanan untuk periode tertentu. Mulailah dengan memilih beberapa menu sederhana, membuat daftar belanja, dan menyiapkan bahan yang bisa disimpan dengan aman. Rencana makan membantu memperkirakan kebutuhan belanja dan mengurangi kebingungan memilih menu. Tetap fleksibel: sesuaikan rencana dengan jadwal, ketersediaan bahan, selera, serta kebutuhan pribadi.' }
];

const navItems = [['home', 'Beranda'], ['calculator', 'Kalkulator'], ['foods', 'Database makanan'], ['planner', 'Meal planner'], ['articles', 'Artikel']];

function Icon({ name }) {
  const icons = { home: '⌂', calculator: '▦', foods: '◉', planner: '▣', articles: '▤', leaf: '✳', search: '⌕', arrow: '↗', plus: '+', close: '×', check: '✓' };
  return <span aria-hidden="true" className="icon">{icons[name] || '•'}</span>;
}

export default function Home() {
  const [active, setActive] = useState('home');
  const [foods, setFoods] = useState(fallbackFoods);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [weight, setWeight] = useState('60');
  const [height, setHeight] = useState('162');
  const [age, setAge] = useState('20');
  const [sex, setSex] = useState('female');
  const [activity, setActivity] = useState('1.375');
  const [calculated, setCalculated] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [mealType, setMealType] = useState('Sarapan');
  const [mealItems, setMealItems] = useState([]);
  const [selectedFood, setSelectedFood] = useState('');
  const [servings, setServings] = useState('1');
  const [feedback, setFeedback] = useState({ name: '', rating: '5', message: '' });
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [notice, setNotice] = useState('');
  const [articleOpen, setArticleOpen] = useState(null);
  const [dbStatus, setDbStatus] = useState('Menghubungkan database…');
  const [userId, setUserId] = useState(null);
  const [loadingMeals, setLoadingMeals] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) { setDbStatus('Mode demo — database belum dihubungkan'); return; }
    let alive = true;
    (async () => {
      const { data: authData, error: authError } = await supabase.auth.getSession();
      let user = authData?.session?.user;
      if (!user) {
        const result = await supabase.auth.signInAnonymously();
        if (result.error){
          console.error('Anonymous sign-in error:', result.error);

          if (alive){
            setDbStatus('Gagal membuat sesi tamu: ' + result.error.message);
          }

          return;
        }
        user = result.data.user;
      }
      if (!alive) return;
      setUserId(user.id);
      setDbStatus('Database terhubung');
      const { data: foodData, error: foodError } = await supabase.from('foods').select('*').order('name');
      if (!foodError && foodData?.length) setFoods(foodData);
    })();
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !userId) return;
    let alive = true;
    (async () => {
      setLoadingMeals(true);
      const { data: plan, error } = await supabase.from('meal_plans').select('id').eq('user_id', userId).eq('meal_date', selectedDate).maybeSingle();
      if (error || !plan) { if (alive) { setMealItems([]); setLoadingMeals(false); } return; }
      const { data } = await supabase.from('meal_items').select('id, meal_type, servings, foods(id,name,category,serving,calories,protein,carbs,fat)').eq('plan_id', plan.id).order('created_at');
      if (alive) { setMealItems((data || []).map(x => ({ id: x.id, meal_type: x.meal_type, servings: Number(x.servings), food: Array.isArray(x.foods) ? x.foods[0] : x.foods }))); setLoadingMeals(false); }
    })();
    return () => { alive = false; };
  }, [selectedDate, userId]);

  const filteredFoods = useMemo(() => foods.filter(f => (category === 'Semua' || f.category === category) && f.name.toLowerCase().includes(query.toLowerCase())), [foods, category, query]);
  const totals = useMemo(() => mealItems.reduce((a, x) => ({ calories: a.calories + Number(x.food?.calories || 0) * x.servings, protein: a.protein + Number(x.food?.protein || 0) * x.servings, carbs: a.carbs + Number(x.food?.carbs || 0) * x.servings, fat: a.fat + Number(x.food?.fat || 0) * x.servings }), { calories: 0, protein: 0, carbs: 0, fat: 0 }), [mealItems]);
  const bmr = sex === 'female' ? 10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) - 161 : 10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) + 5;
  const tdee = Math.round(bmr * Number(activity));

  async function addMeal() {
    const food = foods.find(f => String(f.id) === String(selectedFood));
    if (!food) { setNotice('Pilih makanan terlebih dahulu.'); return; }
    const amount = Math.max(0.25, Number(servings) || 1);
    if (!isSupabaseConfigured || !userId) {
      setMealItems(old => [...old, { id: `local-${Date.now()}`, meal_type: mealType, servings: amount, food }]);
      setNotice('Makanan ditambahkan (mode demo).'); return;
    }
    let { data: plan, error } = await supabase.from('meal_plans').select('id').eq('user_id', userId).eq('meal_date', selectedDate).maybeSingle();
    if (error) { setNotice('Gagal membaca meal plan: ' + error.message); return; }
    if (!plan) {
      const created = await supabase.from('meal_plans').insert({ user_id: userId, meal_date: selectedDate }).select('id').single();
      if (created.error) { setNotice('Gagal membuat meal plan: ' + created.error.message); return; }
      plan = created.data;
    }
    const inserted = await supabase.from('meal_items').insert({ plan_id: plan.id, user_id: userId, food_id: food.id, meal_type: mealType, servings: amount }).select('id').single();
    if (inserted.error) { setNotice('Gagal menyimpan makanan: ' + inserted.error.message); return; }
    setMealItems(old => [...old, { id: inserted.data.id, meal_type: mealType, servings: amount, food }]);
    setNotice('Makanan berhasil disimpan ke database.');
  }

  async function removeMeal(item) {
    if (isSupabaseConfigured && userId && !String(item.id).startsWith('local-')) {
      const { error } = await supabase.from('meal_items').delete().eq('id', item.id).eq('user_id', userId);
      if (error) { setNotice('Gagal menghapus: ' + error.message); return; }
    }
    setMealItems(old => old.filter(x => x.id !== item.id));
    setNotice('Makanan dihapus dari meal planner.');
  }

  async function sendFeedback(e) {
    e.preventDefault();
    if (!feedback.message.trim()) return;
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('feedback').insert({ name: feedback.name.trim() || 'Pengunjung', rating: Number(feedback.rating), message: feedback.message.trim() });
      if (error) { setNotice('Feedback belum terkirim: ' + error.message); return; }
    }
    setFeedbackSent(true);
    setFeedback({ name: '', rating: '5', message: '' });
  }

  function go(id) { setActive(id); setArticleOpen(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => go('home')}><span className="brand-mark"><Icon name="leaf" /></span><span>nutria<small>YOUR NUTRITION COMPANION</small></span></a>
        <nav className="desktop-nav">{navItems.map(([id, label]) => <button key={id} className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => go(id)}>{label}</button>)}</nav>
        <button className="nav-cta" onClick={() => go('calculator')}>Mulai sekarang <Icon name="arrow" /></button>
      </header>

      {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Tutup">×</button></div>}

      {active === 'home' && <>
        <section className="hero wrap" id="home">
          <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> SMALL STEPS, HEALTHIER DAYS</div><h1>Eat well.<br/><em>Live well.</em></h1><p className="hero-desc">Kenali kebutuhan nutrisimu, temukan pilihan makanan yang lebih seimbang, dan rencanakan menu harian dengan lebih mudah.</p><div className="hero-actions"><button className="btn-primary" onClick={() => go('calculator')}>Hitung kebutuhan nutrisi <Icon name="arrow"/></button><button className="btn-text" onClick={() => go('foods')}>Jelajahi makanan <span>→</span></button></div><div className="hero-note"><span className="avatar-stack"><i>🥑</i><i>🥕</i><i>🍋</i></span><span>Informasi sederhana untuk pilihan yang lebih baik.</span></div></div>
          <div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card"><div className="art-label">A BALANCED PLATE</div><div className="plate"><div className="plate-food plate-veg">🥦<br/>🥕</div><div className="plate-food plate-protein">🥚</div><div className="plate-food plate-carb">🍚</div></div><div className="art-caption"><span>Eat a variety of foods</span><span className="art-check">✓</span></div></div><div className="floating-chip chip-top">🌱 &nbsp; Better choices, daily</div><div className="floating-chip chip-bottom"><span className="chip-icon">♡</span><span><b>Little by little</b><small>Build healthy habits</small></span></div><span className="sparkle sparkle-a">✳</span><span className="sparkle sparkle-b">✦</span></div>
        </section>
        <section className="stats wrap"><div><b>01</b><span>Know your needs</span></div><div><b>02</b><span>Explore your food</span></div><div><b>03</b><span>Plan your meals</span></div><div className="stats-note">A healthier routine starts with<br/>one small decision.</div></section>
        <section className="section wrap"><div className="section-heading"><div><div className="eyebrow">YOUR WELLNESS TOOLKIT</div><h2>Mulai dari hal<br/><em>yang sederhana.</em></h2></div><p>Alat praktis untuk membantumu memahami nutrisi dan membuat pilihan makan sehari-hari.</p></div><div className="feature-grid"><button className="feature-card feature-green" onClick={() => go('calculator')}><span className="feature-icon">⌗</span><span className="feature-number">01 / CALCULATOR</span><h3>Kenali kebutuhan<br/>tubuhmu.</h3><p>Hitung estimasi kebutuhan energi harian berdasarkan profil dan aktivitasmu.</p><span className="feature-arrow">↗</span></button><button className="feature-card feature-cream" onClick={() => go('foods')}><span className="feature-icon">◉</span><span className="feature-number">02 / FOOD LIBRARY</span><h3>Kenali isi<br/>piringmu.</h3><p>Jelajahi informasi kalori dan makronutrien dari berbagai makanan.</p><span className="feature-arrow">↗</span></button><button className="feature-card feature-peach" onClick={() => go('planner')}><span className="feature-icon">▦</span><span className="feature-number">03 / MEAL PLANNER</span><h3>Rencanakan<br/>menu harian.</h3><p>Susun menu makan dan lihat ringkasan nutrisi dalam satu tempat.</p><span className="feature-arrow">↗</span></button></div></section>
        <section className="quote-band"><div className="wrap quote-inner"><span className="quote-mark">“</span><p>Healthy eating is not about strict limitations.<br/><em>It’s about balance, variety, and consistency.</em></p><span className="quote-leaf">✳</span></div></section>
        <section className="section wrap"><div className="section-heading compact"><div><div className="eyebrow">LEARN SOMETHING NEW</div><h2>Nutrition <em>notes.</em></h2></div><button className="btn-text" onClick={() => go('articles')}>Lihat semua artikel →</button></div><div className="article-grid">{articles.slice(0, 3).map((a, i) => <ArticleCard key={a.title} article={a} index={i} onClick={() => { setArticleOpen(a); setActive('articles'); }}/>)}</div></section>
      </>}

      {active === 'calculator' && <section className="page-section wrap"><PageIntro eyebrow="KNOW YOUR BODY" title={<>Your daily<br/><em>energy needs.</em></>} text="Hitung estimasi kebutuhan energi harianmu sebagai titik awal untuk memahami kebutuhan tubuh."/><div className="calculator-layout"><div className="panel form-panel"><h3>Informasi dasar</h3><p className="muted">Isi data berikut untuk mendapatkan estimasi.</p><div className="form-grid"><Field label="Usia (tahun)"><input type="number" min="15" max="100" value={age} onChange={e => {setAge(e.target.value);setCalculated(false);}}/></Field><Field label="Berat badan (kg)"><input type="number" min="25" max="300" value={weight} onChange={e => {setWeight(e.target.value);setCalculated(false);}}/></Field><Field label="Tinggi badan (cm)"><input type="number" min="100" max="250" value={height} onChange={e => {setHeight(e.target.value);setCalculated(false);}}/></Field><Field label="Jenis kelamin saat lahir"><select value={sex} onChange={e => {setSex(e.target.value);setCalculated(false);}}><option value="female">Perempuan</option><option value="male">Laki-laki</option></select></Field><Field label="Tingkat aktivitas" wide><select value={activity} onChange={e => {setActivity(e.target.value);setCalculated(false);}}><option value="1.2">Minim aktivitas / banyak duduk</option><option value="1.375">Aktivitas ringan (1–3 hari/minggu)</option><option value="1.55">Aktivitas sedang (3–5 hari/minggu)</option><option value="1.725">Aktivitas tinggi (6–7 hari/minggu)</option><option value="1.9">Aktivitas sangat tinggi</option></select></Field></div><button className="btn-primary full" onClick={() => setCalculated(true)}>Hitung kebutuhan energi <Icon name="arrow"/></button><p className="tiny-note">Perhitungan menggunakan rumus Mifflin–St Jeor dan faktor aktivitas. Hasil merupakan estimasi, bukan diagnosis atau rekomendasi medis.</p></div><div className="result-panel">{calculated ? <><div className="result-label">ESTIMASI KEBUTUHAN ENERGI HARIAN</div><div className="result-number">{tdee.toLocaleString('id-ID')}<small>kkal / hari</small></div><div className="result-divider"/><div className="result-row"><span>Basal Metabolic Rate (BMR)</span><b>{Math.round(bmr).toLocaleString('id-ID')} kkal</b></div><div className="result-row"><span>Total Daily Energy Expenditure</span><b>{tdee.toLocaleString('id-ID')} kkal</b></div><div className="result-tip">✳ <span>Gunakan angka ini sebagai gambaran awal. Kebutuhan aktual dapat berbeda menurut kondisi dan tujuan kesehatan.</span></div><button className="btn-light" onClick={() => go('planner')}>Rencanakan menu harian →</button></> : <div className="empty-result"><div className="result-illustration">🌿</div><div className="result-label">YOUR PERSONAL NUTRITION SNAPSHOT</div><h3>Hasilmu akan<br/>muncul di sini.</h3><p>Lengkapi informasi dasar, lalu tekan tombol hitung untuk melihat estimasi kebutuhan energi harian.</p></div>}</div></div></section>}

      {active === 'foods' && <section className="page-section wrap"><PageIntro eyebrow="EXPLORE YOUR FOOD" title={<>Know what’s<br/><em>on your plate.</em></>} text="Cari makanan dan kenali estimasi kandungan energi serta makronutrien per porsi."/><div className="search-row"><div className="search-box"><Icon name="search"/><input placeholder="Cari nama makanan…" value={query} onChange={e => setQuery(e.target.value)}/></div><select value={category} onChange={e => setCategory(e.target.value)}><option>Semua</option>{[...new Set(foods.map(f => f.category))].map(c => <option key={c}>{c}</option>)}</select></div><div className="food-grid">{filteredFoods.map(food => <div className="food-card" key={food.id}><div className="food-emoji">{food.category === 'Buah' ? '🍎' : food.category === 'Sayuran' ? '🥬' : food.category.includes('Protein') ? '🥚' : food.category === 'Minuman' ? '🥛' : '🍚'}</div><div className="food-category">{food.category}</div><h3>{food.name}</h3><p className="food-serving">Per porsi: {food.serving}</p><div className="food-calories">{Math.round(food.calories)} <small>kkal</small></div><div className="macro-row"><span>Protein <b>{food.protein}g</b></span><span>Karbo <b>{food.carbs}g</b></span><span>Lemak <b>{food.fat}g</b></span></div><button className="add-food" onClick={() => {setSelectedFood(String(food.id));setActive('planner');setNotice(`${food.name} dipilih. Tambahkan ke meal planner.`);}}>+ Tambahkan ke menu</button></div>)}</div>{filteredFoods.length === 0 && <div className="no-results">Tidak ada makanan yang cocok dengan pencarianmu.</div>}<p className="tiny-note center-note">Nilai gizi merupakan estimasi per porsi dan dapat berbeda menurut varietas, merek, serta cara pengolahan. Gunakan sebagai informasi umum.</p></section>}

      {active === 'planner' && <section className="page-section wrap"><PageIntro eyebrow="PLAN YOUR DAY" title={<>A little planning,<br/><em>a better plate.</em></>} text="Tambahkan makanan ke jadwal harianmu dan lihat ringkasan estimasi nutrisi."/><div className="planner-toolbar"><Field label="Tanggal"><input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)}/></Field><div className="db-indicator"><span className={isSupabaseConfigured && dbStatus === 'Database terhubung' ? 'status-dot online' : 'status-dot'}/>{dbStatus}</div></div><div className="planner-layout"><div className="panel add-panel"><h3>Tambah makanan</h3><p className="muted">Pilih makanan dan waktu makan.</p><Field label="Waktu makan"><select value={mealType} onChange={e => setMealType(e.target.value)}><option>Sarapan</option><option>Makan siang</option><option>Makan malam</option><option>Camilan</option></select></Field><Field label="Pilih makanan"><select value={selectedFood} onChange={e => setSelectedFood(e.target.value)}><option value="">Pilih dari database makanan</option>{foods.map(f => <option key={f.id} value={f.id}>{f.name} — {f.calories} kkal</option>)}</select></Field><Field label="Jumlah porsi"><input type="number" min="0.25" step="0.25" value={servings} onChange={e => setServings(e.target.value)}/></Field><button className="btn-primary full" onClick={addMeal}>Tambahkan ke meal plan <Icon name="plus"/></button><p className="tiny-note">{isSupabaseConfigured ? 'Data disimpan ke database untuk sesi pengunjung ini.' : 'Mode demo aktif. Hubungkan Supabase agar data tersimpan di database.'}</p></div><div className="panel meals-panel"><div className="meals-heading"><div><h3>Rencana makanmu</h3><p className="muted">{new Date(`${selectedDate}T12:00:00`).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</p></div><span className="meal-count">{mealItems.length} item</span></div>{loadingMeals ? <p className="muted">Memuat data…</p> : mealItems.length === 0 ? <div className="empty-meals"><span>🥗</span><b>Belum ada makanan.</b><p>Tambahkan makanan pertama untuk mulai menyusun menu.</p></div> : <div className="meal-list">{['Sarapan','Makan siang','Makan malam','Camilan'].map(type => {const items = mealItems.filter(x => x.meal_type === type); return items.length ? <div className="meal-group" key={type}><h4>{type}</h4>{items.map(item => <div className="meal-item" key={item.id}><span className="meal-item-icon">🍽</span><div className="meal-item-name"><b>{item.food.name}</b><small>{item.servings} porsi · {item.food.serving}</small></div><span className="meal-item-kcal">{Math.round(item.food.calories * item.servings)} kkal</span><button className="remove-item" onClick={() => removeMeal(item)} aria-label="Hapus">×</button></div>)}</div> : null;})}</div>}<div className="nutrition-summary"><h4>Ringkasan nutrisi</h4><div className="summary-calories"><b>{Math.round(totals.calories).toLocaleString('id-ID')}</b><span>kkal total</span></div><div className="summary-macros"><div><span>Protein</span><b>{totals.protein.toFixed(1)} g</b></div><div><span>Karbohidrat</span><b>{totals.carbs.toFixed(1)} g</b></div><div><span>Lemak</span><b>{totals.fat.toFixed(1)} g</b></div></div></div></div></div></section>}

      {active === 'articles' && <section className="page-section wrap"><PageIntro eyebrow="NUTRITION NOTES" title={<>Learn a little.<br/><em>Live a lot.</em></>} text="Bacaan ringan untuk memahami nutrisi, kebiasaan makan, dan perencanaan menu sehari-hari."/>{articleOpen ? <div className="article-detail"><button className="btn-text" onClick={() => setArticleOpen(null)}>← Kembali ke artikel</button><div className="article-hero-art">🌿</div><div className="article-detail-content"><div className="article-meta">{articleOpen.category} · {articleOpen.read} BACA</div><h2>{articleOpen.title}</h2><p className="article-lead">{articleOpen.excerpt}</p><p>{articleOpen.body}</p><div className="article-source">Catatan: Artikel ini merupakan edukasi umum. Untuk kebutuhan gizi khusus atau kondisi medis, konsultasikan dengan tenaga kesehatan yang kompeten.</div></div></div> : <div className="article-grid article-grid-all">{articles.map((a, i) => <ArticleCard key={a.title} article={a} index={i} onClick={() => setArticleOpen(a)}/>)}</div>}</section>}

      <section className="feedback-section"><div className="wrap feedback-layout"><div><div className="eyebrow">HELP US GROW</div><h2>Sudah mencoba<br/><em>Nutria?</em></h2><p>Masukanmu membantu kami memahami pengalaman pengguna dan memperbaiki platform ini.</p><div className="feedback-note">✳ &nbsp; Hanya butuh sekitar satu menit.</div></div><form className="feedback-form" onSubmit={sendFeedback}><h3>Bagikan pengalamanmu</h3>{feedbackSent ? <div className="success-message"><span>✓</span><b>Terima kasih!</b><p>Masukanmu berhasil dicatat. Terima kasih sudah mencoba Nutria.</p><button type="button" className="btn-text" onClick={() => setFeedbackSent(false)}>Kirim masukan lain →</button></div> : <><Field label="Nama (opsional)"><input value={feedback.name} onChange={e => setFeedback({...feedback,name:e.target.value})} placeholder="Nama panggilan"/></Field><Field label="Bagaimana pengalamanmu?"><select value={feedback.rating} onChange={e => setFeedback({...feedback,rating:e.target.value})}><option value="5">5 — Sangat baik</option><option value="4">4 — Baik</option><option value="3">3 — Cukup</option><option value="2">2 — Kurang</option><option value="1">1 — Sangat kurang</option></select></Field><Field label="Saran atau masukan"><textarea required rows="3" value={feedback.message} onChange={e => setFeedback({...feedback,message:e.target.value})} placeholder="Ceritakan pengalamanmu menggunakan Nutria…"/></Field><button className="btn-primary full" type="submit">Kirim feedback <Icon name="arrow"/></button></>}</form></div></section>

      <footer className="footer"><div className="wrap footer-inner"><a className="brand footer-brand" href="#home" onClick={() => go('home')}><span className="brand-mark"><Icon name="leaf"/></span><span>nutria<small>YOUR NUTRITION COMPANION</small></span></a><p>Small steps toward a healthier everyday.</p><span>© 2026 Nutria. Educational purposes only.</span></div></footer>

      <div className="mobile-nav">{navItems.map(([id,label]) => <button key={id} className={active === id ? 'mobile-nav-item active' : 'mobile-nav-item'} onClick={() => go(id)}><Icon name={id}/><small>{label === 'Database makanan' ? 'Makanan' : label === 'Kalkulator' ? 'Hitung' : label === 'Meal planner' ? 'Menu' : label}</small></button>)}</div>
    </main>
  );
}

function Field({ label, children, wide }) { return <label className={wide ? 'field field-wide' : 'field'}><span>{label}</span>{children}</label>; }
function PageIntro({ eyebrow, title, text }) { return <div className="page-intro"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{text}</p></div>; }
function ArticleCard({ article, index, onClick }) { return <button className="article-card" onClick={onClick}><div className={`article-thumb thumb-${index % 5}`}><span>{['🥬','🍋','🥑','🍞','🥗'][index % 5]}</span><small>0{index + 1}</small></div><div className="article-card-body"><div className="article-meta">{article.category} · {article.read}</div><h3>{article.title}</h3><p>{article.excerpt}</p><span className="read-more">Baca artikel <b>↗</b></span></div></button>; }
