import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { businessInfo } from './data';
import { ShoppingCart, Phone, Clock, MapPin, Search, Menu, X, Star, CheckCircle2, ShoppingBag, Truck, CreditCard, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProducts = activeCategory 
    ? businessInfo.popularProducts.filter(p => p.category === activeCategory)
    : businessInfo.popularProducts;

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-primary-700 text-white py-2 px-4 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Phone size={14} /> {businessInfo.phone}</span>
            <span className="flex items-center gap-2"><MapPin size={14} /> Shop No. 12, FC Road, Pune</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Min Order: {businessInfo.deliveryDetails.minimumOrder} | Free Delivery above {businessInfo.deliveryDetails.freeDeliveryAbove}</span>
            <a href="#" className="hover:text-primary-200 transition-colors">WhatsApp Order</a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-primary-600 text-white p-2 rounded-lg">
                <ShoppingBag size={24} />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl leading-tight text-primary-900">Pune Fresh</h1>
                <p className="text-xs text-primary-600 font-medium uppercase tracking-wider">Mart</p>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Home</a>
              <a href="#products" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Products</a>
              <a href="#categories" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Categories</a>
              <a href="#reviews" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Reviews</a>
              <a href="#contact" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Contact</a>
            </nav>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="pl-10 pr-4 py-2 bg-gray-100 border-transparent rounded-full text-sm focus:bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-200 transition-all outline-none w-64"
                />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
              </div>
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-sm whitespace-nowrap shrink-0">
                <ShoppingCart size={16} className="shrink-0" />
                <span>Order Now</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              <a href="#home" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
              <a href="#products" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Products</a>
              <a href="#categories" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Categories</a>
              <a href="#reviews" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
              <a href="#contact" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
              
              <div className="pt-4 mt-2 border-t border-gray-100">
                <button className="w-full bg-primary-600 hover:bg-primary-700 text-white px-5 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0">
                  <ShoppingCart size={20} className="shrink-0" />
                  <span>Order Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
          <div className="absolute inset-0 bg-primary-50/50 -z-10"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-800 text-sm font-medium mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                  </span>
                  {businessInfo.deliveryDetails.deliveryTime} Delivery
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-display font-medium italic text-gray-900 mb-6 leading-tight">
                  Fresh Groceries <br />
                  <span className="text-primary-600">Delivered in Hours</span>
                </h1>
                
                <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
                  {businessInfo.heroDescription}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary-200">
                    <ShoppingCart size={20} />
                    Start Shopping
                  </button>
                  <button className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-semibold text-lg transition-colors flex items-center justify-center gap-2">
                    View Offers
                  </button>
                </div>
                
                <div className="mt-10 flex items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary-500" size={20} />
                    <span>Min. Order {businessInfo.deliveryDetails.minimumOrder}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary-500" size={20} />
                    <span>Free Delivery above {businessInfo.deliveryDetails.freeDeliveryAbove}</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative lg:ml-auto"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000&h=800" 
                    alt="Fresh vegetables in a grocery bag" 
                    className="w-full max-w-lg object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                  
                  {/* Floating badge */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl flex items-center gap-4">
                    <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                      <Star size={24} fill="currentColor" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{businessInfo.rating}/5 Rating</p>
                      <p className="text-sm text-gray-600">Trusted by {businessInfo.customersCount} customers</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features / Why Choose Us */}
        <section className="py-16 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary-50 p-4 rounded-2xl text-primary-600 mb-4">
                  <Truck size={32} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Fast Delivery</h3>
                <p className="text-sm text-gray-500">Delivery in {businessInfo.deliveryDetails.deliveryTime}</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary-50 p-4 rounded-2xl text-primary-600 mb-4">
                  <ShieldCheck size={32} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Fresh Products</h3>
                <p className="text-sm text-gray-500">Quality guaranteed every day</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary-50 p-4 rounded-2xl text-primary-600 mb-4">
                  <CreditCard size={32} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Secure Payments</h3>
                <p className="text-sm text-gray-500">UPI, Cards & Cash on Delivery</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary-50 p-4 rounded-2xl text-primary-600 mb-4">
                  <Search size={32} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Wide Selection</h3>
                <p className="text-sm text-gray-500">{businessInfo.productsCount} products available</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="categories" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
              <p className="text-gray-600">Find everything you need for your daily household requirements.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
              {businessInfo.productCategories.map((category, index) => (
                <div 
                  key={index} 
                  onClick={() => handleCategoryClick(category)}
                  className={`bg-white p-6 rounded-3xl shadow-sm border hover:border-primary-200 hover:shadow-md transition-all cursor-pointer group text-center flex flex-col items-center justify-center min-h-[140px] ${activeCategory === category ? 'border-primary-500 ring-1 ring-primary-500' : 'border-gray-100'}`}
                >
                  <h3 className={`font-bold transition-colors ${activeCategory === category ? 'text-primary-700' : 'text-gray-800 group-hover:text-primary-600'}`}>{category}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Products */}
        <section id="products" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-8">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {activeCategory ? `${activeCategory}` : 'Our Products'}
                </h2>
                <p className="text-gray-600">
                  {activeCategory ? `Fresh and quality ${activeCategory.toLowerCase()} for your daily needs.` : 'Our wide range of items, handpicked for you.'}
                </p>
              </div>
              <div className="hidden sm:flex gap-2">
                {activeCategory && (
                  <button 
                    onClick={() => setActiveCategory(null)}
                    className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full font-medium transition-colors"
                  >
                    Clear Filter
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Clear Filter */}
            {activeCategory && (
              <div className="mb-8 sm:hidden">
                <button 
                  onClick={() => setActiveCategory(null)}
                  className="w-full text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <X size={16} />
                  Clear Filter
                </button>
              </div>
            )}
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {filteredProducts.map((product, index) => (
                <div key={index} className="group border border-gray-100 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 bg-white flex flex-col h-full">
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      {product.category}
                    </div>
                  </div>
                  
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-bold text-gray-900 text-lg mb-1 leading-tight">{product.name}</h3>
                    <div className="mt-auto pt-4 flex items-center justify-between">
                      <p className="font-bold text-xl text-primary-700">{product.price}</p>
                      <button className="bg-primary-50 text-primary-700 hover:bg-primary-600 hover:text-white p-2.5 rounded-full transition-colors" aria-label="Add to cart">
                        <ShoppingCart size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10 text-center sm:hidden">
              <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-900 font-medium py-3 rounded-xl transition-colors">
                View all products
              </button>
            </div>
          </div>
        </section>

        {/* Why Choose Us details */}
        <section className="py-20 bg-primary-900 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Why shop with {businessInfo.name}?</h2>
                <p className="text-primary-100 text-lg mb-8 leading-relaxed max-w-lg">
                  Since {businessInfo.established}, we've been serving the local community with the freshest produce and daily essentials, committed to quality and convenience.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                  {businessInfo.whyChooseUs.map((reason, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="bg-primary-800 p-1.5 rounded-full shrink-0">
                        <CheckCircle2 size={16} className="text-primary-300" />
                      </div>
                      <span className="font-medium text-primary-50">{reason}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-10 pt-10 border-t border-primary-800 grid grid-cols-3 gap-6">
                  <div>
                    <p className="text-3xl font-display font-bold text-white mb-1">{businessInfo.customersCount}</p>
                    <p className="text-sm text-primary-200">Happy Customers</p>
                  </div>
                  <div>
                    <p className="text-3xl font-display font-bold text-white mb-1">{businessInfo.productsCount}</p>
                    <p className="text-sm text-primary-200">Products</p>
                  </div>
                  <div>
                    <p className="text-3xl font-display font-bold text-white mb-1">{businessInfo.rating}</p>
                    <p className="text-sm text-primary-200">{businessInfo.reviewsCount} Reviews</p>
                  </div>
                </div>
              </div>
              
              <div className="relative hidden lg:block">
                <div className="grid grid-cols-2 gap-6 relative z-10">
                  <img src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=600&h=800" alt="Fresh produce" className="rounded-2xl w-full h-[300px] object-cover mt-12 shadow-2xl" />
                  <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600&h=800" alt="Grocery store" className="rounded-2xl w-full h-[300px] object-cover -mt-12 shadow-2xl" />
                </div>
                {/* Decorative blob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-800/50 rounded-full blur-3xl -z-10"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
              <p className="text-gray-600">Don't just take our word for it. Here's what our community thinks.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {businessInfo.reviews.map((review, index) => (
                <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-1 mb-4 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill={i < review.rating ? "currentColor" : "none"} stroke={i < review.rating ? "currentColor" : "#e5e7eb"} />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 font-medium text-lg italic">"{review.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                      {review.name.charAt(0)}
                    </div>
                    <span className="font-bold text-gray-900">{review.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
              <p className="text-gray-600">The dedicated people working hard to bring you the best service.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {businessInfo.team.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="relative mb-4 mx-auto w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-gray-100">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                  <p className="text-primary-600 font-medium text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            </div>
            
            <div className="space-y-4">
              {businessInfo.faqs.map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-start gap-3">
                    <span className="text-primary-500 shrink-0">Q.</span>
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 pl-7">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-primary-500 text-white p-2 rounded-lg">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl leading-tight text-white">Pune Fresh</h2>
                  <p className="text-xs text-primary-400 font-medium uppercase tracking-wider">Mart</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {businessInfo.tagline}. Quality products, affordable prices, and excellent customer service.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="#products" className="text-gray-400 hover:text-white transition-colors">Products</a></li>
                <li><a href="#categories" className="text-gray-400 hover:text-white transition-colors">Categories</a></li>
                <li><a href="#reviews" className="text-gray-400 hover:text-white transition-colors">Reviews</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-6">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-gray-400">
                  <MapPin className="shrink-0 mt-1" size={20} />
                  <span>{businessInfo.address}</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="shrink-0" size={20} />
                  <span>{businessInfo.phone}</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{businessInfo.email}</span>
                </li>
              </ul>
            </div>

            {/* Working Hours */}
            <div>
              <h3 className="font-bold text-lg mb-6">Working Hours</h3>
              <ul className="space-y-2">
                {businessInfo.workingHours.map((wh, index) => (
                  <li key={index} className="flex justify-between text-gray-400 text-sm">
                    <span>{wh.day}</span>
                    <span>{wh.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved.
            </p>
            <div className="flex gap-4">
              <span className="text-gray-500 text-sm font-medium">Payment Methods:</span>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-400">UPI</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-400">Cards</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-400">COD</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Bottom Bar Stats */}
      <div className="px-4 py-4 bg-gray-100 border-t border-gray-200 text-xs font-medium text-gray-500 uppercase tracking-widest hidden md:flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <span>Min. Order: {businessInfo.deliveryDetails.minimumOrder}</span>
            <span>Delivery: {businessInfo.deliveryDetails.deliveryTime}</span>
            <span>Radius: {businessInfo.deliveryDetails.deliveryRadius}</span>
          </div>
          <div className="flex gap-6">
            <span className="text-primary-700">Instagram: {businessInfo.socialMedia.instagram}</span>
            <span>Facebook: {businessInfo.socialMedia.facebook}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
