import express from 'express';
const router = express.Router();
import { expressjwt as jwt } from 'express-jwt';
const auth = jwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['HS256'], //default algorithm
    //userProperty: 'payload
    userProperty: 'req.auth'
});

import ctrlLocations from '../controllers/locations.js';
import ctrlReviews from '../controllers/reviews.js';
import ctrlAuth from '../controllers/authentication.js';
//import jwt from "jsonwebtoken";

// locations
router
    .route('/locations')
    .get(ctrlLocations.locationsListByDistance)
    .post(ctrlLocations.locationsCreate);
router
    .route('/locations/:locationId')
    .get(ctrlLocations.locationsReadOne)
    .put(ctrlLocations.locationsUpdateOne)
    .delete(ctrlLocations.locationsDeleteOne);

// reviews
router
    .route('/locations/:locationId/reviews')
    .post(auth, ctrlReviews.reviewsCreate);
router
    .route('/locations/:locationId/reviews/:reviewId')
    .get(ctrlReviews.reviewsReadOne)
    .put(auth, ctrlReviews.reviewsUpdateOne)
    .delete(auth, ctrlReviews.reviewsDeleteOne);

router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);

export default router;
