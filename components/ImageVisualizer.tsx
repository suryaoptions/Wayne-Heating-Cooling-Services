
import React, { useState, useRef } from 'react';
import { editImageWithGemini } from '../services/geminiService';

const ImageVisualizer: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [processing, setProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setEditedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setProcessing(true);
    try {
      const base64Data = image.split(',')[1];
      const result = await editImageWithGemini(base64Data, prompt);
      if (result) {
        setEditedImage(result);
      }
    } catch (err) {
      alert("Error visualizing transformation. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-2xl mt-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4">
        <span className="bg-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Nano Banana AI Powered</span>
      </div>
      <div className="max-w-4xl mx-auto text-center mb-8">
        <h3 className="text-3xl font-bold mb-4">Visualize Your Upgrade</h3>
        <p className="text-gray-400">Upload a photo of your current HVAC area (yard or wall) and tell our AI what you'd like to see (e.g., "Show a modern slim AC unit on this wall", "Show a high-efficiency furnace installation").</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="aspect-video bg-slate-800 border-2 border-dashed border-slate-700 rounded-xl flex items-center justify-center cursor-pointer hover:border-blue-500 transition-colors overflow-hidden relative"
          >
            {image ? (
              <img src={image} alt="Original" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center">
                <p className="text-slate-400">Click to upload photo of your yard or wall</p>
              </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
          </div>
          
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
            <textarea
              placeholder="Describe your equipment upgrade..."
              className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 resize-none h-24"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button
              onClick={handleEdit}
              disabled={processing || !image || !prompt}
              className={`w-full py-3 mt-4 rounded-lg font-bold transition-all ${
                processing || !image || !prompt 
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg'
              }`}
            >
              {processing ? 'Generating Vision...' : 'Preview Your Comfort Upgrade'}
            </button>
          </div>
        </div>

        <div className="aspect-video bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center overflow-hidden relative group">
          {editedImage ? (
            <>
              <img src={editedImage} alt="Transformed" className="w-full h-full object-cover" />
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-medium">
                AI Vision Preview
              </div>
            </>
          ) : (
            <div className="text-center p-8">
              {processing ? (
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-slate-400">Rendering high-efficiency equipment...</p>
                </div>
              ) : (
                <p className="text-slate-500 italic">Your equipment preview will appear here</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageVisualizer;
