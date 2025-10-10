import express, { NextFunction, Request, Response } from 'express'
import { UserController } from './user.controller';
import { fileUploader } from '../../helper/fileUploder';
import { UserValidation } from './user.validation';


const router = express.Router();

router.post(
    "/create-patient",
    fileUploader.upload.single('file'),
    (req: Request, res: Response, next: NextFunction) => {
        //console.log("before", req.body)
        req.body = UserValidation.createPatientValidationSchema.parse(JSON.parse(req.body.data))
        //console.log("after", req.body)
        return UserController.createPatient(req, res, next)
    }

)

// create doctor
// create admin

export const userRoutes = router;