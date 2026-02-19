
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v7 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(6);
const v9 = new Float64Array(v7);
FuzzerInjectionPoint(7);
v9.set(C0);