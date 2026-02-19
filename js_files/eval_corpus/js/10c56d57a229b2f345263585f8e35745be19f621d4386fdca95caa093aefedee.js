
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(4);
const v3 = Array();
FuzzerInjectionPoint(5);
v3[0] = v3;
FuzzerInjectionPoint(6);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(8);
        a7.unshift(C0);
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C4(v1, v3);