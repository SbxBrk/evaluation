
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = C0.constructor;
FuzzerInjectionPoint(4);
const v4 = new Float64Array(1436);
FuzzerInjectionPoint(5);
Array.fromAsync(v4, v1).then(Uint8Array, Array);