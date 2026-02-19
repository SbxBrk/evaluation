
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(6);
FuzzerInjectionPoint(2);
class C3 extends Array {

    constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        v2.unshift(a6);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C3(Array, Array, 6, C3);