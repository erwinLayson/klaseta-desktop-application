import { useState } from "react";
import { Modal } from "../../components/Modal";


export function ClassesHistoryPages() {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <div className="dashboard-page">
            <div className="dashboard-page-header">
                <div>
                    <h1 className="dashboard-page-title">Classes &amp; History</h1>
                    <p className="dashboard-page-subtitle">
                        Review your active classrooms and past term records.
                    </p>
                </div>
            </div>

            <div className="dashboard-card">
                <h2 className="dashboard-card-title">Classroom Records</h2>
                <p className="dashboard-card-muted mt-1">
                    Your assigned classrooms and session history will appear here.
                </p>

                <button
                    type="button"
                    className="btn btn-primary mt-4"
                    onClick={() => setIsModalOpen(prev => !prev)}
                >
                    + Create Classroom
                </button>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Create Classroom"
                size="md"
                footer={
                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => setIsModalOpen(false)}
                        >
                            Cancel
                        </button>
                        <button type="button" className="btn btn-primary">
                            Create Classroom
                        </button>
                    </div>
                }
            >
                <p>Hello World</p>
            </Modal>

        </div>
    );
}
