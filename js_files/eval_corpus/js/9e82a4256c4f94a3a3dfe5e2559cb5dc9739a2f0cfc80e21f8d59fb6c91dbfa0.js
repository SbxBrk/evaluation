
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 30872n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float32Array.toString = f1;
FuzzerInjectionPoint(5);
const v4 = new Date();
FuzzerInjectionPoint(6);
try { v4.setUTCFullYear(Date, Float32Array); } catch (e) {}
FuzzerInjectionPoint(7);