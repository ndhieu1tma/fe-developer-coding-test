import { Injectable } from "@angular/core";
import { Profile } from "../models/profile.model";
import { delay, of } from "rxjs";

@Injectable({providedIn: 'root'})
export class ProfileService {

    saveProfile(profile : Profile) {
        console.log('Checking', profile);
        return of(true).pipe(delay(1000));
    }
}