import { getDashboardStats } from '../services/dashboardService.js';

export const getStats = async (req, res) => {
    try {
        const stats = await getDashboardStats(req.user._id);

        return res.status(200).json({
            success: true,
            data: stats
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve dashboard statistics'
        });
    }
};