
import React, { useState, useRef, useCallback } from 'react';
import { editProductImage } from '../services/geminiService';

export const Editor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image || !prompt.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const result = await editProductImage(image, prompt);
      setEditedImage(result);
    } catch (err: any) {
      setError(err.message || 'Failed to edit image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = `prosnap-ai-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          {/* Controls Panel */}
          <div className="w-full lg:w-1/3 p-8 border-r border-slate-100 bg-slate-50/50">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">AI Workspace</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">1. Upload Product Photo</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${image ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-300 hover:border-indigo-400 hover:bg-white'}`}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileUpload} 
                    className="hidden" 
                    accept="image/*"
                  />
                  {image ? (
                    <div className="relative inline-block">
                      <img src={image} className="w-24 h-24 object-cover rounded-lg shadow-sm" alt="Preview" />
                      <div className="absolute -top-2 -right-2 bg-indigo-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px]">
                        <i className="fas fa-check"></i>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-indigo-600 mb-2 text-2xl">
                        <i className="fas fa-cloud-upload-alt"></i>
                      </div>
                      <p className="text-sm font-medium text-slate-900">Click to upload</p>
                      <p className="text-xs text-slate-500">PNG, JPG up to 10MB</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">2. Instructions</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., 'Remove the background and put it on a white marble floor' or 'Add a retro cinematic filter'"
                  className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none text-sm"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {['Remove Background', 'Add Soft Lighting', 'Cinema Filter'].map(suggestion => (
                    <button 
                      key={suggestion}
                      onClick={() => setPrompt(suggestion)}
                      className="text-[10px] font-bold uppercase tracking-wider bg-white border border-slate-200 px-3 py-1.5 rounded-full hover:bg-slate-50 transition-colors text-slate-600"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading || !image || !prompt}
                className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${loading || !image || !prompt ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'}`}
              >
                {loading ? (
                  <>
                    <i className="fas fa-circle-notch fa-spin"></i>
                    Processing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-magic"></i>
                    Generate Result
                  </>
                )}
              </button>
              
              {error && (
                <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-xs rounded-xl flex items-start gap-3">
                  <i className="fas fa-exclamation-circle mt-0.5"></i>
                  <span>{error}</span>
                </div>
              )}
            </div>
          </div>

          {/* Result Viewport */}
          <div className="flex-1 p-8 bg-slate-100/50 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-700">Preview</h3>
              {editedImage && (
                <button 
                  onClick={downloadImage}
                  className="text-indigo-600 font-semibold flex items-center gap-2 hover:underline"
                >
                  <i className="fas fa-download"></i>
                  Save to Computer
                </button>
              )}
            </div>
            
            <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-inner overflow-hidden flex items-center justify-center relative group">
              {!image && !editedImage && (
                <div className="text-center p-12">
                  <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                    <i className="fas fa-image"></i>
                  </div>
                  <p className="text-slate-400 font-medium">Your edited photo will appear here</p>
                </div>
              )}

              {image && !editedImage && !loading && (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <img src={image} className="max-w-[80%] max-h-[80%] object-contain rounded-lg opacity-60" alt="Original" />
                  <p className="mt-4 text-slate-400 font-medium italic">Original photo loaded. Add prompt to start.</p>
                </div>
              )}

              {loading && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-6"></div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Our AI is thinking...</h4>
                  <p className="text-slate-500 max-w-xs">Removing background and applying professional lighting. This usually takes 10-15 seconds.</p>
                </div>
              )}

              {editedImage && (
                <div className="relative w-full h-full flex items-center justify-center p-4">
                  <img src={editedImage} className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" alt="Edited" />
                  <div className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                    AI Enhanced
                  </div>
                </div>
              )}
            </div>
            
            <p className="mt-6 text-xs text-slate-400 text-center italic">
              * AI results vary based on photo quality. For best results, use bright, centered product shots.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
