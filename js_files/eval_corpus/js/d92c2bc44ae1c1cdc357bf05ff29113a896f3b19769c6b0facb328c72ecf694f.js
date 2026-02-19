
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
try { C3.apply(v2, v2); } catch (e) {}