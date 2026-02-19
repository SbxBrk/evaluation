
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:a*)+(?:a+){0,0}?/;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f2.name;
FuzzerInjectionPoint(6);
try { v5.replace(v0, Int16Array); } catch (e) {}
FuzzerInjectionPoint(7);