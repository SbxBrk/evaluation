
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    1073741824;

    constructor(a2, a3) {
FuzzerInjectionPoint(4);
        const v4 = { __proto__: this, 2027: this };
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v5 = new C0(C0, C0);
FuzzerInjectionPoint(8);
new C0(v5, C0);