
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(3);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    return a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
try { JSON.parse(v2, f3); } catch (e) {}
FuzzerInjectionPoint(6);