import express from 'express';
import { teamMemberController } from './team-member.controller';
import validateRequest from '../../middleware/validateRequest';
import {
  createTeamMemberSchema,
  updateTeamMemberSchema,
  deleteTeamMemberSchema,
} from './team-member.validation';
import { uploadTeamMember } from '../../middleware/upload';

const router = express.Router();

// Team Member routes
router.post(
  '/',
  uploadTeamMember.single('image'),
  validateRequest(createTeamMemberSchema),
  teamMemberController.createTeamMember
);

router.get('/', teamMemberController.getAllTeamMembers);

router.get('/:id', teamMemberController.getTeamMemberById);

router.patch(
  '/:id',
  uploadTeamMember.single('image'),
  validateRequest(updateTeamMemberSchema),
  teamMemberController.updateTeamMember
);

router.delete(
  '/:id',
  validateRequest(deleteTeamMemberSchema),
  teamMemberController.deleteTeamMember
);

export default router;








