
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return 7;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    return {};
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = /W5(a)\1/mugiy;
FuzzerInjectionPoint(8);
v7.toString = f5;
FuzzerInjectionPoint(9);
const v8 = f1.constructor;
FuzzerInjectionPoint(10);
try { v8(v7, 7); } catch (e) {}
FuzzerInjectionPoint(11);