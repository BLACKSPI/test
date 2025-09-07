import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const expenses = await prisma.expense.findMany({
      include: {
        user: true,
        category: true
      },
      orderBy: {
        date: 'desc'
      }
    });
    
    return NextResponse.json(expenses);
  } catch (error) {
    console.error('Error fetching expenses:', error);
    return NextResponse.json(
      { error: 'Error fetching expenses' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Get or create a user (using a default user for simplicity)
    let user = await prisma.user.findFirst();
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: 'default@example.com',
          name: 'Default User'
        }
      });
    }
    
    // Get or create the category
    let category = await prisma.category.findFirst({
      where: { name: data.category }
    });
    
    if (!category) {
      category = await prisma.category.create({
        data: { name: data.category }
      });
    }
    
    // Create the expense
    const expense = await prisma.expense.create({
      data: {
        amount: parseFloat(data.amount),
        description: data.description,
        date: new Date(data.date || new Date()),
        userId: user.id,
        categoryId: category.id
      },
      include: {
        user: true,
        category: true
      }
    });
    
    return NextResponse.json(expense);
  } catch (error) {
    console.error('Error creating expense:', error);
    return NextResponse.json(
      { error: 'Error creating expense' },
      { status: 500 }
    );
  }
}
