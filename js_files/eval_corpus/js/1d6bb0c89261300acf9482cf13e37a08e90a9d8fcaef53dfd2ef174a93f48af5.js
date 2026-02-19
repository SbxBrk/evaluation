
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    throw F1;
FuzzerInjectionPoint(6);
    return -5.0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F1.toString = f4;
FuzzerInjectionPoint(9);
const v6 = new Date();
FuzzerInjectionPoint(10);
try { v6.setUTCHours(-5.0, -5.0, F1); } catch (e) {}
FuzzerInjectionPoint(11);