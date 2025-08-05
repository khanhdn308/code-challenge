import { Router } from 'express';
import controllers from '../controllers/index';

const router = Router();

router.post('/items', controllers.ResourceController.createResource.bind(controllers.ResourceController));
router.get('/items', controllers.ResourceController.getResources.bind(controllers.ResourceController));
router.get('/items/:id', controllers.ResourceController.getResourceById.bind(controllers.ResourceController));
router.put('/items/:id', controllers.ResourceController.updateResource.bind(controllers.ResourceController));
router.delete('/items/:id', controllers.ResourceController.deleteResource.bind(controllers.ResourceController));

export default router;