import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

// GET /api/dogs - Get all dogs for the current user
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const dogs = await prisma.dog.findMany({
      where: { ownerId: session.user.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: dogs });
  } catch (error) {
    console.error('Error fetching dogs:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dogs' },
      { status: 500 }
    );
  }
}

// POST /api/dogs - Create a new dog
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      name,
      breed,
      age,
      weight,
      size,
      gender,
      isNeutered,
      photo,
      specialNeeds,
      medicalInfo,
      behaviorNotes,
      isVaccinated,
      veterinarianContact,
      emergencyContact,
    } = body;

    // Validate required fields
    if (!name || !breed || !age || !weight || !size || !gender) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const dog = await prisma.dog.create({
      data: {
        ownerId: session.user.id,
        name,
        breed,
        age: parseInt(age),
        weight: parseFloat(weight),
        size,
        gender,
        isNeutered: isNeutered || false,
        photo,
        specialNeeds,
        medicalInfo,
        behaviorNotes,
        isVaccinated: isVaccinated !== false,
        veterinarianContact,
        emergencyContact,
      },
    });

    return NextResponse.json({ success: true, data: dog }, { status: 201 });
  } catch (error) {
    console.error('Error creating dog:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create dog' },
      { status: 500 }
    );
  }
}
