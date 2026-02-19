
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
const v1 = v0.toLocaleString(v0, v0);
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try { JSON.parse(v1, f3); } catch (e) {}
FuzzerInjectionPoint(7);