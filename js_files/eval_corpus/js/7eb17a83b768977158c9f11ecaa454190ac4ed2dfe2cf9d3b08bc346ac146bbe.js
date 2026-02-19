
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new Uint32Array(3127);
FuzzerInjectionPoint(2);
function f8() {
FuzzerInjectionPoint(3);
    return v6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
[BigInt64Array,f8,...BigInt64Array] = f8();
FuzzerInjectionPoint(6);
Date.UTC(3459, 512, 9);
FuzzerInjectionPoint(7);