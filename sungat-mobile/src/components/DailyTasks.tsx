import React from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import { Typography } from './Typography';
import { Card } from './Card';
import { scale, verticalScale } from '../utils/responsive';
import { taskService, DashboardTask } from '../services/taskService';

export const DailyTasks: React.FC = () => {
    const [tasks, setTasks] = React.useState<DashboardTask[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        setLoading(true);
        try {
            const data = await taskService.getDailyTasks();
            setTasks(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggle = async (id: string, current: boolean) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !current } : t));
        try {
            await taskService.toggleTask(id, current);
        } catch (error) {
            console.error(error);
            setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: current } : t));
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Typography variant="h3" bold>Studio Schedule</Typography>
                    <Typography variant="caption" color={theme.colors.gray[400]}>TODAY'S PRODUCTION TASKS</Typography>
                </View>
                <TouchableOpacity style={styles.refreshBtn} onPress={loadTasks} disabled={loading}>
                    {loading ? (
                        <ActivityIndicator size="small" color={theme.colors.brand.gold} />
                    ) : (
                        <Ionicons name="reload" size={scale(18)} color={theme.colors.brand.gold} />
                    )}
                </TouchableOpacity>
            </View>

            <Card variant="glass" style={styles.listCard}>
                {tasks.length === 0 && !loading ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="calendar-outline" size={scale(40)} color={theme.colors.gray[100]} />
                        <Typography variant="body" color={theme.colors.gray[400]}>No tasks scheduled today</Typography>
                    </View>
                ) : (
                    tasks.map((task, index) => (
                        <TouchableOpacity
                            key={task.id}
                            style={[styles.taskItem, index !== tasks.length - 1 && styles.borderBottom]}
                            onPress={() => handleToggle(task.id, task.completed)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.timeColumn}>
                                <Typography variant="caption" bold color={task.completed ? theme.colors.gray[300] : theme.colors.black}>{task.time}</Typography>
                                <View style={[styles.typeBadge, { backgroundColor: getTaskColor(task.type) + '15' }]}>
                                    <View style={[styles.typeDot, { backgroundColor: getTaskColor(task.type) }]} />
                                </View>
                            </View>

                            <View style={styles.contentColumn}>
                                <Typography
                                    variant="body"
                                    bold
                                    style={[
                                        styles.taskTitle,
                                        task.completed && styles.taskCompleted
                                    ]}
                                >
                                    {task.title}
                                </Typography>
                                <Typography variant="caption" color={theme.colors.gray[400]}>{task.subtitle}</Typography>
                            </View>

                            <View style={styles.checkColumn}>
                                <View style={[
                                    styles.checkBox,
                                    task.completed && styles.checkBoxActive
                                ]}>
                                    {task.completed && <Ionicons name="checkmark" size={scale(14)} color={theme.colors.white} />}
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))
                )}
            </Card>
        </View>
    );
};

const getTaskColor = (type: DashboardTask['type']) => {
    switch (type) {
        case 'audition': return '#9013FE';
        case 'meeting': return '#4A90E2';
        case 'deadline': return '#D0021B';
        default: return '#7ED321';
    }
};

const styles = StyleSheet.create({
    container: {
        marginBottom: verticalScale(30),
        paddingHorizontal: scale(25),
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: verticalScale(20),
    },
    refreshBtn: {
        width: scale(40),
        height: scale(40),
        borderRadius: theme.roundness.none,
        backgroundColor: theme.colors.gray[50],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: theme.colors.black,
    },
    listCard: {
        padding: scale(8),
        borderRadius: theme.roundness.none,
    },
    taskItem: {
        flexDirection: 'row',
        padding: scale(15),
        alignItems: 'center',
    },
    borderBottom: {
        borderBottomWidth: 1.5,
        borderBottomColor: 'rgba(0,0,0,0.1)',
    },
    timeColumn: {
        width: scale(65),
        alignItems: 'center',
        gap: verticalScale(6),
    },
    typeBadge: {
        paddingHorizontal: scale(8),
        paddingVertical: verticalScale(4),
        borderRadius: theme.roundness.none,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    typeDot: {
        width: scale(6),
        height: scale(6),
        borderRadius: 0,
    },
    contentColumn: {
        flex: 1,
        paddingLeft: scale(5),
    },
    taskTitle: {
        fontSize: scale(15),
    },
    taskCompleted: {
        textDecorationLine: 'line-through',
        color: theme.colors.gray[300],
    },
    checkColumn: {
        paddingLeft: scale(15),
    },
    checkBox: {
        width: scale(26),
        height: scale(26),
        borderRadius: theme.roundness.none,
        borderWidth: 2,
        borderColor: theme.colors.black,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkBoxActive: {
        backgroundColor: theme.colors.accent.greenText,
        borderColor: theme.colors.accent.greenText,
    },
    emptyState: {
        padding: scale(40),
        alignItems: 'center',
        gap: verticalScale(10),
    }
});
