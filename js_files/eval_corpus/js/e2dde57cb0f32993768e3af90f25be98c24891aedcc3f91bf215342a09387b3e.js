
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [11,45838,-44286,-6];
FuzzerInjectionPoint(2);
const v1 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(3);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(5);
        new Float64Array(a6.flat());
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v10 = new C3(Array, v1);
FuzzerInjectionPoint(9);
const t8 = v10.constructor;
FuzzerInjectionPoint(10);
new t8(v0, v0);