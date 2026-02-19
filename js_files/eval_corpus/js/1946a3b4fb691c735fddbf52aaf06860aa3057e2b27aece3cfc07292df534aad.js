
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ["arguments","arguments"];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f2.constructor;
FuzzerInjectionPoint(6);
try { v1.reduce(v7); } catch (e) {}
FuzzerInjectionPoint(7);