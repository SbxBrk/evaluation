
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(3127);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
[BigInt64Array,f4,...BigInt64Array] = f4();
FuzzerInjectionPoint(6);