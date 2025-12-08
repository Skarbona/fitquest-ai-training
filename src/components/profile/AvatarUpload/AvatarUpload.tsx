'use client';

import { useState, useRef } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { Avatar } from '@/components/shared/Avatar';
import { Button } from '@/components/common';

interface AvatarUploadProps {
  currentAvatar?: string;
  userName: string;
  onUploadSuccess?: (url: string) => void;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function AvatarUpload({ 
  currentAvatar, 
  userName,
  onUploadSuccess,
  size = 'xl' 
}: AvatarUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setError(null);
    
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('avatar', file);

      const response = await fetch('/api/users/avatar', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      
      if (onUploadSuccess) {
        onUploadSuccess(data.avatarUrl);
      }
      
      setPreview(null);
    } catch (err) {
      setError('Failed to upload avatar. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancel = () => {
    setPreview(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemove = async () => {
    setIsUploading(true);
    try {
      await fetch('/api/users/avatar', {
        method: 'DELETE',
      });
      
      setPreview(null);
      if (onUploadSuccess) {
        onUploadSuccess('');
      }
    } catch (err) {
      setError('Failed to remove avatar');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative group">
        <Avatar 
          src={preview || currentAvatar} 
          name={userName}
          size={size}
        />
        
        <button
          onClick={() => fileInputRef.current?.click()}
          className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded-full transition-all flex items-center justify-center cursor-pointer"
        >
          <span className="text-white opacity-0 group-hover:opacity-100 text-2xl">
            📷
          </span>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {error && (
        <p className="text-sm text-red-600 text-center">
          {error}
        </p>
      )}

      {preview && !error && (
        <div className="flex gap-2">
          <Button
            onClick={handleUpload}
            variant="primary"
            size="sm"
            isLoading={isUploading}
          >
            Upload
          </Button>
          <Button
            onClick={handleCancel}
            variant="outline"
            size="sm"
            disabled={isUploading}
          >
            Cancel
          </Button>
        </div>
      )}

      {!preview && (
        <div className="flex gap-2">
          <Button
            onClick={() => fileInputRef.current?.click()}
            variant="outline"
            size="sm"
          >
            Choose Photo
          </Button>
          {currentAvatar && (
            <Button
              onClick={handleRemove}
              variant="outline"
              size="sm"
              isLoading={isUploading}
            >
              Remove
            </Button>
          )}
        </div>
      )}

      <p className="text-xs text-gray-500 text-center">
        JPG, PNG or GIF. Max size 5MB.
      </p>
    </div>
  );
}

