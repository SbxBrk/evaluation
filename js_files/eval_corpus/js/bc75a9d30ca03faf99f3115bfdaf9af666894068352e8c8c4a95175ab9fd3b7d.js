
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 257;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    return {};
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2.toString = f3;
FuzzerInjectionPoint(8);
const v7 = new Date();
FuzzerInjectionPoint(9);
try { v7.setHours(257, 257, Array, f2); } catch (e) {}
FuzzerInjectionPoint(10);