import { AbstractControl, ValidationErrors } from "@angular/forms";

export function commonpassword(control: AbstractControl): ValidationErrors | null {


    let commonpass = ["user123", "aryan123", 'aryan2008']

    if (commonpass.includes(control.value))
        return { "commonpass": true }
    else
        return null
}