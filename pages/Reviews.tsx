
import React from 'react';
import { Review } from '../types';

const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah Jenkins',
    role: 'Shopify Store Owner',
    content: "ProSnap AI completely changed how I handle product launches. I used to spend hours in Photoshop, now I just tell the AI what I want. The background removal is flawlessly accurate!",
    rating: 5,
    avatar: 'https://picsum.photos/seed/sarah/100/100'
  },
  {
    id: '2',
    author: 'Marcus Chen',
    role: 'E-commerce Photographer',
    content: "I use this as a first pass for all my clients. It cleans up dust and scratches better than most manual retouching tools. High quality and extremely fast.",
    rating: 5,
    avatar: 'https://picsum.photos/seed/marcus/100/100'
  },
  {
    id: '3',
    author: 'Elena Rodriguez',
    role: 'Social Media Manager',
    content: "The ability to add filters and change backgrounds just by typing is magic. I can create a dozen different 'looks' for a single product shot in minutes.",
    rating: 4,
    avatar: 'https://picsum.photos/seed/elena/100/100'
  }
];

export const Reviews: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Users Say</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">Join thousands of sellers who have simplified their workflow with ProSnap AI.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((review) => (
          <div key={review.id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <div className="flex items-center mb-6">
              {[...Array(5)].map((_, i) => (
                <i key={i} className={`fas fa-star text-sm ${i < review.rating ? 'text-yellow-400' : 'text-slate-200'}`}></i>
              ))}
            </div>
            <p className="text-slate-700 italic mb-8 flex-1">"{review.content}"</p>
            <div className="flex items-center">
              <img src={review.avatar} alt={review.author} className="w-12 h-12 rounded-full border-2 border-indigo-50 mr-4" />
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{review.author}</h4>
                <p className="text-slate-500 text-xs">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-indigo-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-3xl font-bold mb-6">Ready to transform your brand?</h3>
          <p className="text-indigo-100 mb-10 max-w-xl mx-auto">Get started today and see why top-tier sellers prefer ProSnap for their photography needs.</p>
          <button className="bg-white text-indigo-600 px-10 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg shadow-indigo-800/20">
            Create Your First Edit
          </button>
        </div>
        {/* Abstract shapes for visual appeal */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      </div>
    </div>
  );
};
