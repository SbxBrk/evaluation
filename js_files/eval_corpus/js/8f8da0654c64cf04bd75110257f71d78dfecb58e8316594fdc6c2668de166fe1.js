
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        const v6 = new Date(a4);
FuzzerInjectionPoint(4);
        v6.setUTCFullYear(9);
FuzzerInjectionPoint(5);
        return v6;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v8 = new C1(C1, 9);
FuzzerInjectionPoint(9);
v8.toLocaleString(C1, v8, 9);