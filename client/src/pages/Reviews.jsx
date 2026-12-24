import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Send,
  CheckCircle,
  MessageSquarePlus,
  ShoppingBag,
  Sparkles,
  MapPin
} from 'lucide-react';
import api from '../services/api';
import SEO from '../components/SEO';
import { useToast } from '../context/ToastContext';
import { DEFAULT_PRODUCT_REVIEWS } from '../utils/defaultProducts';

export default function Reviews() {
  const { addToast } = useToast();

  const [reviews, setReviews] = useState([]);
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({ count: 0, average: '5.0' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showForm, setShowForm] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    author_name: '',
    location: '',
    product_id: '',
    rating: 5,
    title: '',
    comment: ''
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        const [revRes, prodRes] = await Promise.all([
          api.get('/reviews', { signal: controller.signal, cache: false }),
          api.get('/products', { signal: controller.signal }).catch(() => null)
        ]);

        if (revRes?.success && Array.isArray(revRes.reviews)) {
          setReviews(revRes.reviews);
          setStats({
            count: revRes.totalReviews || revRes.count || revRes.reviews.length,
            average: revRes.averageRating || '5.0'
          });
        } else {
          setReviews(DEFAULT_PRODUCT_REVIEWS);
          setStats({ count: DEFAULT_PRODUCT_REVIEWS.length, average: '4.9' });
        }

        if (prodRes?.success && Array.isArray(prodRes.products)) {
          setProducts(prodRes.products);
        }
      } catch (err) {
        if (err.name === 'CanceledError' || controller.signal.aborted) return;
        setError('Unable to load live reviews right now.');
        setReviews(DEFAULT_PRODUCT_REVIEWS);
        setStats({ count: DEFAULT_PRODUCT_REVIEWS.length, average: '4.9' });
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => controller.abort();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.author_name.trim() || !form.comment.trim()) {
      addToast('Please provide your name and review comments.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        author_name: form.author_name.trim(),
        location: form.location.trim() || 'India',
        rating: form.rating,
        title: form.title.trim(),
        comment: form.comment.trim(),
        product_id: form.product_id ? parseInt(form.product_id, 10) : null
      };

      const res = await api.post('/reviews', payload);
      if (res?.success) {
        addToast('Thank you! Your review has been published.', 'success');
        if (res.review) {
          setReviews((prev) => {
            const updated = [res.review, ...prev];
            const total = updated.reduce((sum, r) => sum + Number(r.rating || 5), 0);
            setStats({
              count: updated.length,
              average: (total / updated.length).toFixed(1)
            });
            return updated;
          });
        }
        setForm({
          author_name: '',
          location: '',
          product_id: '',
          rating: 5,
          title: '',
          comment: ''
        });
        setShowForm(false);
      } else {
        addToast(res?.message || 'Failed to submit review.', 'error');
      }
    } catch (err) {
      addToast(err.message || 'Failed to submit review. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FDF7F8] min-h-screen py-12 sm:py-16">
      <SEO
        title="Customer Reviews | ZEBA Period Care"
        description="Read real verified reviews from women across India who use ZEBA Periods Pain Relief Heating Pads, and share your own experience."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Banner */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-brand-brightPink bg-brand-softPink px-3.5 py-1 rounded-full border border-brand-primaryPink/30">
            <Sparkles className="w-3.5 h-3.5" />
            Real Customer Stories
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-deepPurple">
            Customer Reviews
          </h1>
          <p className="text-sm text-[#805A82] leading-relaxed">
            Discover how women across India stay comfortable every month with ZEBA, and share your own story.
          </p>
        </div>

        {/* Summary & Action Bar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-primaryPink/25 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-[#FDF7F8] border border-brand-primaryPink/30 flex flex-col items-center justify-center">
              <span className="font-display font-black text-2xl text-brand-deepPurple leading-none">
                {stats.average}
              </span>
              <span className="text-[10px] font-bold text-[#805A82] mt-0.5">out of 5</span>
            </div>
            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start space-x-1 text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-sm font-bold text-brand-deepPurple">
                Based on {stats.count || reviews.length} customer reviews
              </p>
              <p className="text-xs text-[#805A82]">
                Verified comfort stories from students, professionals & mothers
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-brightPink to-brand-deepPink text-white font-bold text-xs uppercase tracking-wider shadow-md hover:opacity-95 transition-all"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>{showForm ? 'Hide Review Form' : 'Write a Review'}</span>
            </button>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-brand-primaryPink/30 bg-white text-brand-deepPurple hover:bg-[#FDF7F8] font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Shop Pads</span>
            </Link>
          </div>
        </div>

        {/* Review Submission Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-brand-brightPink/25 shadow-md space-y-5"
          >
            <div>
              <h2 className="font-display font-extrabold text-xl text-brand-deepPurple">
                Write a Review
              </h2>
              <p className="text-xs text-[#805A82] mt-1">
                Your honest feedback helps other women make confident period care choices.
              </p>
            </div>

            {/* Interactive Star Rating Picker */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-brand-deepPurple">Your Rating *</label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() => setForm({ ...form, rating: starValue })}
                    className="p-1 rounded-lg hover:bg-amber-50 transition-colors focus:outline-none"
                    aria-label={`Rate ${starValue} star${starValue > 1 ? 's' : ''}`}
                  >
                    <Star
                      className={`w-7 h-7 transition-colors ${
                        starValue <= form.rating
                          ? 'fill-brand-gold text-brand-gold'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-bold text-[#805A82]">
                  {form.rating} / 5
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-brand-deepPurple mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.author_name}
                  onChange={(e) => setForm({ ...form, author_name: e.target.value })}
                  placeholder="e.g. Priya Sharma"
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-primaryPink/30 text-sm focus:outline-none focus:border-brand-brightPink"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-deepPurple mb-1">
                  City / Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g. Kochi, Kerala"
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-primaryPink/30 text-sm focus:outline-none focus:border-brand-brightPink"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-brand-deepPurple mb-1">
                  Review Title
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Soothing relief all day at work"
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-primaryPink/30 text-sm focus:outline-none focus:border-brand-brightPink"
                />
              </div>
              {products.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-brand-deepPurple mb-1">
                    Product (Optional)
                  </label>
                  <select
                    value={form.product_id}
                    onChange={(e) => setForm({ ...form, product_id: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-primaryPink/30 text-sm focus:outline-none focus:border-brand-brightPink bg-white"
                  >
                    <option value="">All ZEBA Heating Pads</option>
                    {products.map((prod) => (
                      <option key={prod.id} value={prod.id}>
                        {prod.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-deepPurple mb-1">
                Your Review *
              </label>
              <textarea
                rows={4}
                required
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
                placeholder="Tell others how ZEBA helped with your period cramps..."
                className="w-full px-4 py-2.5 rounded-xl border border-brand-primaryPink/30 text-sm focus:outline-none focus:border-brand-brightPink"
              />
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="px-7 py-3 rounded-xl bg-brand-deepPurple hover:bg-brand-brightPink text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all disabled:opacity-50 shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Submitting...' : 'Submit Review'}</span>
              </button>
            </div>
          </form>
        )}

        {/* Error Notice */}
        {error && (
          <div className="p-4 rounded-2xl bg-amber-50 text-amber-800 text-xs border border-amber-200 text-center">
            {error}
          </div>
        )}

        {/* Reviews Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-44 rounded-3xl bg-white/80 animate-pulse border border-brand-primaryPink/20"
              />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-brand-primaryPink/25 text-center space-y-3">
            <p className="text-sm font-bold text-brand-deepPurple">
              No customer reviews yet.
            </p>
            <p className="text-xs text-[#805A82]">
              Be the first to share your experience with ZEBA!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-3xl bg-white border border-brand-primaryPink/25 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-0.5 text-brand-gold">
                      {[...Array(Math.max(1, Math.min(5, Number(rev.rating) || 5)))].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#805A82]">
                      {new Date(rev.created_at || Date.now()).toLocaleDateString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  {rev.title && (
                    <h3 className="font-display font-bold text-base text-brand-deepPurple">
                      "{rev.title}"
                    </h3>
                  )}

                  <p className="text-xs sm:text-sm text-[#805A82] leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-brand-primaryPink/15 flex items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-xs text-brand-deepPurple block">
                      {rev.author_name}
                    </span>
                    <span className="text-[11px] text-[#805A82] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      <span>{rev.location || 'India'}</span>
                    </span>
                  </div>
                  <span className="text-emerald-700 font-semibold text-[11px] flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
