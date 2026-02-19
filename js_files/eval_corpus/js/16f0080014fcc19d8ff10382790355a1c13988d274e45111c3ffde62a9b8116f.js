
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(2393);
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
        a5--;
FuzzerInjectionPoint(5);
        a6.includes(a5);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C3(Int8Array, v2);