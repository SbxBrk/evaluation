
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float32Array[Symbol.iterator] = f1;
FuzzerInjectionPoint(5);
try { new Float32Array(Float32Array); } catch (e) {}
FuzzerInjectionPoint(6);