'use client';

import { useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { Avatar } from '@/components/shared/Avatar';
import { Button } from '@/components/common';

interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: string;
  likes?: number;
}

interface CommentSectionProps {
  activityId: string;
  initialComments?: Comment[];
}

export function CommentSection({ activityId, initialComments = [] }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const currentUser = useAppSelector(state => state.auth.user);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch(`/api/activities/${activityId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: newComment,
          parentId: replyingTo,
        }),
      });
      
      if (response.ok) {
        const comment = await response.json();
        setComments(prev => [comment, ...prev]);
        setNewComment('');
        setReplyingTo(null);
      }
    } catch (error) {
      console.error('Failed to post comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLikeComment = async (commentId: string) => {
    try {
      await fetch(`/api/activities/${activityId}/comments/${commentId}/like`, {
        method: 'POST',
      });
      
      setComments(prev => prev.map(comment => {
        if (comment.id === commentId) {
          return {
            ...comment,
            likes: (comment.likes || 0) + 1,
          };
        }
        return comment;
      }));
    } catch (error) {
      console.error('Failed to like comment');
    }
  };

  const formatTimeAgo = (date: string) => {
    const now = new Date();
    const commentDate = new Date(date);
    const diffInMs = now.getTime() - commentDate.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    
    if (diffInMinutes < 1) return 'just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <Avatar 
          src={currentUser?.avatar} 
          name={currentUser?.name || 'You'}
          size="sm"
        />
        <form onSubmit={handleSubmit} className="flex-1">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={replyingTo ? 'Write a reply...' : 'Write a comment...'}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200 resize-none"
            disabled={isSubmitting}
          />
          <div className="flex items-center gap-2 mt-2">
            <Button
              type="submit"
              size="sm"
              variant="primary"
              isLoading={isSubmitting}
              disabled={!newComment.trim()}
            >
              Post
            </Button>
            {replyingTo && (
              <button
                type="button"
                onClick={() => setReplyingTo(null)}
                className="text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="space-y-3">
        {comments.length === 0 && (
          <p className="text-center text-gray-500 text-sm py-4">
            No comments yet. Be the first to comment!
          </p>
        )}
        
        {comments.map((comment) => (
          <div key={comment.id} className="flex items-start gap-3">
            <Avatar 
              src={comment.userAvatar} 
              name={comment.userName}
              size="sm"
            />
            <div className="flex-1">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm text-gray-900">
                    {comment.userName}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatTimeAgo(comment.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  {comment.content}
                </p>
              </div>
              
              <div className="flex items-center gap-3 mt-1 ml-3">
                <button
                  onClick={() => handleLikeComment(comment.id)}
                  className="text-xs text-gray-600 hover:text-primary-600 font-medium"
                >
                  Like {comment.likes ? `(${comment.likes})` : ''}
                </button>
                <button
                  onClick={() => setReplyingTo(comment.id)}
                  className="text-xs text-gray-600 hover:text-primary-600 font-medium"
                >
                  Reply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

