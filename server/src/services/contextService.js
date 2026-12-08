import Project from '../models/Project.js';
import Task from '../models/Task.js';

export const getUserContext = async (userId) => {
    const now = new Date();

    const [
        projects,
        tasks,
        totalProjects,
        totalTasks,
        completedTasks,
        overdueTasks
    ] = await Promise.all([
        Project.find({ owner: userId })
            .select('name -_id')
            .sort({ createdAt: -1 })
            .limit(20)
            .lean(),

        Task.find({ owner: userId })
            .select('title status priority dueDate project -_id')
            .populate({
                path: 'project',
                select: 'name -_id',
                match: { owner: userId }
            })
            .sort({ createdAt: -1 })
            .limit(30)
            .lean(),

        Project.countDocuments({ owner: userId }),

        Task.countDocuments({ owner: userId }),

        Task.countDocuments({
            owner: userId,
            status: 'COMPLETED'
        }),

        Task.countDocuments({
            owner: userId,
            status: { $ne: 'COMPLETED' },
            dueDate: { $lt: now }
        })
    ]);

    return {
        currentDate: now.toISOString(),

        statistics: {
            totalProjects,
            totalTasks,
            completedTasks,
            overdueTasks,
            completionRate: totalTasks
                ? Math.round((completedTasks / totalTasks) * 100)
                : 0
        },

        projects: projects.map(project => ({
            name: project.name.slice(0, 100)
        })),

        tasks: tasks.map(task => ({
            title: task.title.slice(0, 100),
            status: task.status,
            priority: task.priority,
            dueDate: task.dueDate,
            project: task.project?.name?.slice(0, 100) ?? null
        })),

        contextLimits: {
            projectsTruncated: totalProjects > projects.length,
            tasksTruncated: totalTasks > tasks.length
        }
    };
};