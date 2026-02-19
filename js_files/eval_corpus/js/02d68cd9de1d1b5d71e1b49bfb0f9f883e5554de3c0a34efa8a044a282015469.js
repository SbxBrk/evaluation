
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v3 = new SharedArrayBuffer();
FuzzerInjectionPoint(4);
v3.toString = f0;
FuzzerInjectionPoint(5);
try { new Float32Array(v3, 2296, v3); } catch (e) {}
FuzzerInjectionPoint(6);