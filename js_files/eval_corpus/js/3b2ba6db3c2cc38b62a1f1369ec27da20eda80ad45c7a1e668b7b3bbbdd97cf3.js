
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    return {};
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1.toString = f2;
FuzzerInjectionPoint(8);
const v6 = new Date(2399);
FuzzerInjectionPoint(9);
try { v6.setHours(2399, f1); } catch (e) {}
FuzzerInjectionPoint(10);