import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

// GET /api/dogs/[id] - Get a specific dog
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const dog = await prisma.dog.findUnique({
      where: { id },
      include: {
        owner: {
          select: { id: true, name: true, email: true, phone: true },
        },
      },
    });

    if (!dog) {
      return NextResponse.json({ success: false, error: 'Dog not found' }, { status: 404 });
    }

    // Only owner can view their dog's full details
    if (dog.ownerId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    return NextResponse.json({ success: true, data: dog });
  } catch (error) {
    console.error('Error fetching dog:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dog' },
      { status: 500 }
    );
  }
}

// PUT /api/dogs/[id] - Update a dog
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const existingDog = await prisma.dog.findUnique({ where: { id } });

    if (!existingDog) {
      return NextResponse.json({ success: false, error: 'Dog not found' }, { status: 404 });
    }

    if (existingDog.ownerId !== session.user.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    const body = await request.json();

    const dog = await prisma.dog.update({
      where: { id },
      data: {
        name: body.name,
        breed: body.breed,
        age: body.age ? parseInt(body.age) : undefined,
        weight: body.weight ? parseFloat(body.weight) : undefined,
        size: body.size,
        gender: body.gender,
        isNeutered: body.isNeutered,
        photo: body.photo,
        specialNeeds: body.specialNeeds,
        medicalInfo: body.medicalInfo,
        behaviorNotes: body.behaviorNotes,
        isVaccinated: body.isVaccinated,
        veterinarianContact: body.veterinarianContact,
        emergencyContact: body.emergencyContact,
      },
    });

    return NextResponse.json({ success: true, data: dog });
  } catch (error) {
    console.error('Error updating dog:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update dog' },
      { status: 500 }
    );
  }
}

// DELETE /api/dogs/[id] - Delete a dog
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const existingDog = await prisma.dog.findUnique({ where: { id } });

    if (!existingDog) {
      return NextResponse.json({ success: false, error: 'Dog not found' }, { status: 404 });
    }

    if (existingDog.ownerId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    await prisma.dog.delete({ where: { id } });

    return NextResponse.json({ success: true, message: 'Dog deleted successfully' });
  } catch (error) {
    console.error('Error deleting dog:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete dog' },
      { status: 500 }
    );
  }
}
