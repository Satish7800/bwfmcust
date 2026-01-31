import { Injectable } from '@angular/core';
// import { FormMgrService } from './services/form-mgr.service';
// import { FormHelperService } from './services/frm-helper';
// import { UploadService } from './services/upload.service';
// import { UtilsService } from '../services/utility-services/utils.service';
import { AuthService } from './auth.service';
import { CoreDataService } from './core-data.service';
import { FormMgrService } from './form-mgr.service';
import { UtilsService } from './utils.service';

@Injectable({
  providedIn: 'root',
})
export class BwfmService {
  constructor(public AuthSvc: AuthService, public CoreData: CoreDataService, public Utils: UtilsService, public FrmSvc: FormMgrService) {}
}
