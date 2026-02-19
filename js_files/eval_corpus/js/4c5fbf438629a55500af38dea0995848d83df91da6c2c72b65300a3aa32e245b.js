
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(1024);
FuzzerInjectionPoint(2);
const v5 = Float64Array.name;
FuzzerInjectionPoint(3);
class C6 {

    constructor(a8, a9, a10) {
FuzzerInjectionPoint(5);
        v3[a10] = Float64Array;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C6(v5, v5, v5);
FuzzerInjectionPoint(9);
new C6(2135, 1024, 2135);