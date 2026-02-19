
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [[]];
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    v1.length /= 41575;
FuzzerInjectionPoint(4);
    return a6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try { f3(v1, f3, v1); } catch (e) {}
FuzzerInjectionPoint(7);