import { TeamMember } from './team-member.model';
import {
  ITeamMember,
  ICreateTeamMemberRequest,
  IUpdateTeamMemberRequest,
  IDeleteResponse,
} from './team-member.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';
import fs from 'fs';
import path from 'path';

const createTeamMember = async (teamMemberData: ICreateTeamMemberRequest): Promise<ITeamMember> => {
  const teamMember = new TeamMember({
    employeeName: teamMemberData.employeeName,
    designation: teamMemberData.designation,
    image: teamMemberData.image,
    shortDescription: teamMemberData.shortDescription,
    facebook: teamMemberData.facebook,
    linkedin: teamMemberData.linkedin,
  });

  const savedTeamMember = await teamMember.save();
  return formatTeamMemberResponse(savedTeamMember);
};

const getTeamMemberById = async (teamMemberId: string): Promise<ITeamMember> => {
  const teamMember = await TeamMember.findById(teamMemberId);
  if (!teamMember) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Team member not found');
  }
  return formatTeamMemberResponse(teamMember);
};

const getAllTeamMembers = async (): Promise<ITeamMember[]> => {
  const teamMembers = await TeamMember.find().sort({ createdAt: -1 });
  return teamMembers.map((teamMember) => formatTeamMemberResponse(teamMember));
};

const updateTeamMember = async (
  teamMemberId: string,
  updateData: IUpdateTeamMemberRequest
): Promise<ITeamMember> => {
  const teamMember = await TeamMember.findById(teamMemberId);
  if (!teamMember) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Team member not found');
  }

  if (updateData.employeeName !== undefined) {
    teamMember.employeeName = updateData.employeeName;
  }
  if (updateData.designation !== undefined) {
    teamMember.designation = updateData.designation;
  }
  if (updateData.shortDescription !== undefined) {
    teamMember.shortDescription = updateData.shortDescription;
  }
  if (updateData.facebook !== undefined) {
    teamMember.facebook = updateData.facebook;
  }
  if (updateData.linkedin !== undefined) {
    teamMember.linkedin = updateData.linkedin;
  }
  if (updateData.image !== undefined) {
    // Delete old image file if it exists
    if (teamMember.image) {
      await deleteImageFile(teamMember.image);
    }
    teamMember.image = updateData.image;
  }

  const updatedTeamMember = await teamMember.save();
  return formatTeamMemberResponse(updatedTeamMember);
};

const deleteTeamMember = async (teamMemberId: string): Promise<IDeleteResponse> => {
  const teamMember = await TeamMember.findById(teamMemberId);
  if (!teamMember) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Team member not found');
  }

  // Delete the image file if it exists
  if (teamMember.image) {
    await deleteImageFile(teamMember.image);
  }

  await TeamMember.findByIdAndDelete(teamMemberId);

  return {
    message: 'Team member deleted successfully',
    deletedId: teamMemberId,
  };
};

// Helper function to format response
const formatTeamMemberResponse = (teamMember: any): ITeamMember => {
  return {
    id: teamMember._id ? teamMember._id.toString() : teamMember.id,
    employeeName: teamMember.employeeName,
    designation: teamMember.designation,
    image: teamMember.image,
    shortDescription: teamMember.shortDescription,
    facebook: teamMember.facebook,
    linkedin: teamMember.linkedin,
    createdAt: teamMember.createdAt ? teamMember.createdAt.toISOString() : undefined,
    updatedAt: teamMember.updatedAt ? teamMember.updatedAt.toISOString() : undefined,
  };
};

const deleteImageFile = async (imagePath: string): Promise<void> => {
  try {
    const filePath = path.join(process.cwd(), imagePath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    // Log error but don't throw - file deletion failure shouldn't break the operation
    console.error('Error deleting image file:', error);
  }
};

export const teamMemberService = {
  createTeamMember,
  getTeamMemberById,
  getAllTeamMembers,
  updateTeamMember,
  deleteTeamMember,
  deleteImageFile,
};





