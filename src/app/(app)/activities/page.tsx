'use client';

import { useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { ActivityForm, ActivityList, QuickLog } from '@/components/activities';
import { Modal } from '@/components/common';
import { Button } from '@/components/common';

export default function ActivitiesPage() {
  const { activities, isLoading } = useAppSelector((state) => state.activities);
  const [showModal, setShowModal] = useState(false);

  const handleDelete = (id: string) => {
    console.log('Delete activity:', id);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Activities</h1>
        <Button onClick={() => setShowModal(true)} variant="primary">
          + Log Activity
        </Button>
      </div>

      <QuickLog />

      <div className="mt-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Recent Activities
        </h2>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <ActivityList activities={activities} onDelete={handleDelete} />
        )}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Log New Activity"
      >
        <ActivityForm
          onSuccess={() => setShowModal(false)}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
}

