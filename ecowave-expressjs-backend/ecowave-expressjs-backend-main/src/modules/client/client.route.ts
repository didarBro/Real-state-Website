import express from 'express';
import { clientController } from './client.controller';
import validateRequest from '../../middleware/validateRequest';
import {
  createClientSchema,
  updateClientSchema,
  deleteClientSchema,
} from './client.validation';
import { uploadClient } from '../../middleware/upload';

const router = express.Router();

// Client routes
router.post(
  '/',
  uploadClient.single('authorImage'),
  validateRequest(createClientSchema),
  clientController.createClient
);

router.get('/', clientController.getAllClients);

router.get('/:id', clientController.getClientById);

router.patch(
  '/:id',
  uploadClient.single('authorImage'),
  validateRequest(updateClientSchema),
  clientController.updateClient
);

router.delete(
  '/:id',
  validateRequest(deleteClientSchema),
  clientController.deleteClient
);

export default router;








