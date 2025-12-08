'use client';

import { useState, useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { createActivity } from '@/store/slices/activitiesSlice';
import { Input } from '@/components/common';
import { Button } from '@/components/common';
import { useToast } from '@/hooks';
import type { ActivityFormData } from '@/types';

interface ActivityFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  initialData?: Partial<ActivityFormData>;
}

export function ActivityForm({ onSuccess, onCancel, initialData }: ActivityFormProps) {
  const dispatch = useAppDispatch();
  const { success: showSuccess, error: showError } = useToast();

  const [type, setType] = useState(initialData?.type || 'workout');
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);
  const [duration, setDuration] = useState(initialData?.duration?.toString() || '');
  const [distance, setDistance] = useState(initialData?.distance?.toString() || '');
  const [calories, setCalories] = useState(initialData?.calories?.toString() || '');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [workoutType, setWorkoutType] = useState('running');
  const [intensity, setIntensity] = useState('5');
  const [wellnessType, setWellnessType] = useState('meditation');
  const [quality, setQuality] = useState('5');
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    setDuration('');
    setDistance('');
    setCalories('');
  }, [type]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!type) {
      newErrors.type = 'Activity type is required';
    }

    if (!date) {
      newErrors.date = 'Date is required';
    }

    if (duration && (parseInt(duration) < 1 || parseInt(duration) > 720)) {
      newErrors.duration = 'Duration must be between 1 and 720 minutes';
    }

    if (distance && (parseFloat(distance) < 0 || parseFloat(distance) > 500)) {
      newErrors.distance = 'Distance must be between 0 and 500 km';
    }

    if (calories && (parseInt(calories) < 0 || parseInt(calories) > 10000)) {
      newErrors.calories = 'Calories must be between 0 and 10000';
    }

    if (notes && notes.length > 500) {
      newErrors.notes = 'Notes must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const activityData: ActivityFormData = {
        type: type as any,
        date,
        notes,
      };

      if (duration) activityData.duration = parseInt(duration);
      if (distance) activityData.distance = parseFloat(distance);
      if (calories) activityData.calories = parseInt(calories);

      await dispatch(createActivity(activityData)).unwrap();
      
      showSuccess('Activity logged successfully!');
      
      setType('workout');
      setDate(new Date().toISOString().split('T')[0]);
      setDuration('');
      setDistance('');
      setCalories('');
      setNotes('');
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      showError('Failed to log activity');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setType('workout');
    setDate(new Date().toISOString().split('T')[0]);
    setDuration('');
    setDistance('');
    setCalories('');
    setNotes('');
    setErrors({});
    
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Activity Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200"
          >
            <option value="workout">Workout</option>
            <option value="steps">Steps</option>
            <option value="wellness">Wellness</option>
            <option value="custom">Custom</option>
          </select>
          {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type}</p>}
        </div>

        <Input
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          error={errors.date}
          max={new Date().toISOString().split('T')[0]}
        />
      </div>

      {type === 'workout' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Workout Type
          </label>
          <select
            value={workoutType}
            onChange={(e) => setWorkoutType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200"
          >
            <option value="running">Running</option>
            <option value="cycling">Cycling</option>
            <option value="swimming">Swimming</option>
            <option value="gym">Gym</option>
            <option value="yoga">Yoga</option>
            <option value="other">Other</option>
          </select>
        </div>
      )}

      {type === 'wellness' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Wellness Type
          </label>
          <select
            value={wellnessType}
            onChange={(e) => setWellnessType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200"
          >
            <option value="meditation">Meditation</option>
            <option value="sleep">Sleep</option>
            <option value="water">Water Intake</option>
            <option value="stretching">Stretching</option>
          </select>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          label="Duration (minutes)"
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          error={errors.duration}
          placeholder="30"
          min="1"
          max="720"
        />

        <Input
          label="Distance (km)"
          type="number"
          step="0.1"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          error={errors.distance}
          placeholder="5.0"
          min="0"
          max="500"
        />

        <Input
          label="Calories"
          type="number"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          error={errors.calories}
          placeholder="300"
          min="0"
          max="10000"
        />
      </div>

      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="text-sm text-primary-600 hover:text-primary-700"
      >
        {showAdvanced ? 'Hide' : 'Show'} Advanced Options
      </button>

      {showAdvanced && (
        <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Intensity (1-10)
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={intensity}
              onChange={(e) => setIntensity(e.target.value)}
              className="w-full"
            />
            <p className="text-sm text-gray-600 text-center mt-1">{intensity}/10</p>
          </div>

          {type === 'wellness' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quality (1-10)
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={quality}
                onChange={(e) => setQuality(e.target.value)}
                className="w-full"
              />
              <p className="text-sm text-gray-600 text-center mt-1">{quality}/10</p>
            </div>
          )}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Notes (optional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="How did you feel? Any observations?"
          rows={3}
          maxLength={500}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200"
        />
        {errors.notes && <p className="mt-1 text-sm text-red-600">{errors.notes}</p>}
        <p className="mt-1 text-xs text-gray-500">
          {notes.length}/500 characters
        </p>
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          type="submit"
          variant="primary"
          className="flex-1"
          isLoading={isLoading}
        >
          Log Activity
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="flex-1"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

