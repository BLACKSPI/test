import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // Get expenses by category
    const expensesByCategory = await prisma.expense.groupBy({
      by: ['categoryId'],
      _sum: {
        amount: true
      }
    });
    
    // Get categories
    const categories = await prisma.category.findMany();
    
    // Map category IDs to names and calculate total
    let totalAmount = 0;
    const stats = expensesByCategory.map(item => {
      const category = categories.find(c => c.id === item.categoryId);
      const amount = item._sum.amount || 0;
      totalAmount += amount;
      
      return {
        category: category?.name || 'Unknown',
        amount
      };
    });
    
    // Calculate percentages
    const statsWithPercentage = stats.map(item => ({
      ...item,
      percentage: totalAmount > 0 ? (item.amount / totalAmount) * 100 : 0
    }));
    
    return NextResponse.json({
      totalSpent: totalAmount,
      categories: statsWithPercentage
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return NextResponse.json(
      { error: 'Error fetching statistics' },
      { status: 500 }
    );
  }
}
