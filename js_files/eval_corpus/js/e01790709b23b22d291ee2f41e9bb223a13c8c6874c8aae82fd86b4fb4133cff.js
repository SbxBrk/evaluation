
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a2.d = a2;
FuzzerInjectionPoint(3);
    a3.prototype = 1000;
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1, f1);
FuzzerInjectionPoint(7);
const v6 = f1(f1, f1);
FuzzerInjectionPoint(8);
try { v6.prototype(); } catch (e) {}
FuzzerInjectionPoint(9);