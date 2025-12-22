import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Notification from '@/models/Notification';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';

// GET - Ambil semua notifikasi user yang login
export async function GET(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const unreadOnly = searchParams.get('unreadOnly') === 'true';
    const limit = parseInt(searchParams.get('limit')) || 50;
    
    // Build query
    const query = { userId: session.user.id };
    if (unreadOnly) {
      query.read = false;
    }
    
    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    
    // Count unread
    const unreadCount = await Notification.countDocuments({
      userId: session.user.id,
      read: false,
    });
    
    return NextResponse.json({ 
      notifications,
      unreadCount 
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return NextResponse.json(
      { message: 'Error fetching notifications', error: error.message },
      { status: 500 }
    );
  }
}

// POST - Mark notifikasi sebagai read
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    await connectToDatabase();
    
    const body = await request.json();
    const { notificationId, markAllAsRead } = body;
    
    if (markAllAsRead) {
      // Mark all notifications as read
      await Notification.updateMany(
        { userId: session.user.id, read: false },
        { read: true }
      );
      
      return NextResponse.json({ message: 'All notifications marked as read' });
    } else if (notificationId) {
      // Mark single notification as read
      const notification = await Notification.findOne({
        _id: notificationId,
        userId: session.user.id,
      });
      
      if (!notification) {
        return NextResponse.json(
          { message: 'Notification not found' },
          { status: 404 }
        );
      }
      
      notification.read = true;
      await notification.save();
      
      return NextResponse.json({ message: 'Notification marked as read' });
    } else {
      return NextResponse.json(
        { message: 'notificationId or markAllAsRead required' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error updating notification:', error);
    return NextResponse.json(
      { message: 'Error updating notification', error: error.message },
      { status: 500 }
    );
  }
}

