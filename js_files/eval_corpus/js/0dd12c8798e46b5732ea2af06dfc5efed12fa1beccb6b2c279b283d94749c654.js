
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v5 = new Float64Array(5);
FuzzerInjectionPoint(4);
const v7 = {};
FuzzerInjectionPoint(5);
const v9 = new SharedArrayBuffer(65536);
FuzzerInjectionPoint(6);
const v10 = new Uint32Array(v9);
FuzzerInjectionPoint(7);
v10.set(v5);