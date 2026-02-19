
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new Date();
FuzzerInjectionPoint(5);
try { v3.setUTCMinutes(f0, 1591978718n); } catch (e) {}
FuzzerInjectionPoint(6);