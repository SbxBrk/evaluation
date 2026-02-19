
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = undefined >>> undefined;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f2.toString;
FuzzerInjectionPoint(6);
try { v6.call(v1); } catch (e) {}
FuzzerInjectionPoint(7);