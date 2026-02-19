
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a3 >>> a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = new f1();
FuzzerInjectionPoint(5);
try { v5.constructor(v5, -14335n); } catch (e) {}
FuzzerInjectionPoint(6);
("f").localeCompare();
FuzzerInjectionPoint(7);