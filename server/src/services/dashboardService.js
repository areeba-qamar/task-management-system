import Project from '../models/Project.js';
import Task from '../models/Task.js';

export const getDashboardStats = async (userId) => {

    const [
        totalProjects,
        totalTasks,
        pendingTasks,
        inProgressTasks,
        completedTasks,
        overdueTasks
    ] = await Promise.all([
        Project.countDocuments({ owner: userId }),

        Task.countDocuments({ owner: userId }),

        Task.countDocuments({
            owner: userId,
            status: 'TODO'
        }),

        Task.countDocuments({
            owner: userId,
            status: 'IN_PROGRESS'
        }),

        Task.countDocuments({
            owner: userId,
            status: 'COMPLETED'
        }),

        Task.countDocuments({
            owner: userId,
            status: { $ne: 'COMPLETED' },
            dueDate: { $lt: new Date() }
        })
    ]);

    const completionRate = totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    return {
        totalProjects,
        totalTasks,
        pendingTasks,
        inProgressTasks,
        completedTasks,
        overdueTasks,
        completionRate
    };
};