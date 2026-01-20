import { Client } from './client.model';
import {
  IClient,
  ICreateClientRequest,
  IUpdateClientRequest,
  IDeleteResponse,
} from './client.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';
import fs from 'fs';
import path from 'path';

const createClient = async (clientData: ICreateClientRequest): Promise<IClient> => {
  const client = new Client({
    title: clientData.title,
    description: clientData.description,
    rating: clientData.rating,
    authorName: clientData.authorName,
    authorRole: clientData.authorRole,
    authorImage: clientData.authorImage,
  });

  const savedClient = await client.save();
  return formatClientResponse(savedClient);
};

const getClientById = async (clientId: string): Promise<IClient> => {
  const client = await Client.findById(clientId);
  if (!client) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Client not found');
  }
  return formatClientResponse(client);
};

const getAllClients = async (): Promise<IClient[]> => {
  const clients = await Client.find().sort({ createdAt: -1 });
  return clients.map((client) => formatClientResponse(client));
};

const updateClient = async (
  clientId: string,
  updateData: IUpdateClientRequest
): Promise<IClient> => {
  const client = await Client.findById(clientId);
  if (!client) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Client not found');
  }

  if (updateData.title !== undefined) {
    client.title = updateData.title;
  }
  if (updateData.description !== undefined) {
    client.description = updateData.description;
  }
  if (updateData.rating !== undefined) {
    client.rating = updateData.rating;
  }
  if (updateData.authorName !== undefined) {
    client.authorName = updateData.authorName;
  }
  if (updateData.authorRole !== undefined) {
    client.authorRole = updateData.authorRole;
  }
  if (updateData.authorImage !== undefined) {
    // Delete old image file if it exists
    if (client.authorImage) {
      await deleteImageFile(client.authorImage);
    }
    client.authorImage = updateData.authorImage;
  }

  const updatedClient = await client.save();
  return formatClientResponse(updatedClient);
};

const deleteClient = async (clientId: string): Promise<IDeleteResponse> => {
  const client = await Client.findById(clientId);
  if (!client) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Client not found');
  }

  // Delete the image file if it exists
  if (client.authorImage) {
    await deleteImageFile(client.authorImage);
  }

  await Client.findByIdAndDelete(clientId);

  return {
    message: 'Client deleted successfully',
    deletedId: clientId,
  };
};

// Helper function to format response
const formatClientResponse = (client: any): IClient => {
  return {
    id: client._id ? client._id.toString() : client.id,
    title: client.title,
    description: client.description,
    rating: client.rating,
    authorName: client.authorName,
    authorRole: client.authorRole,
    authorImage: client.authorImage,
    createdAt: client.createdAt ? client.createdAt.toISOString() : undefined,
    updatedAt: client.updatedAt ? client.updatedAt.toISOString() : undefined,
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

export const clientService = {
  createClient,
  getClientById,
  getAllClients,
  updateClient,
  deleteClient,
  deleteImageFile,
};






