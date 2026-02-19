
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /()a*?d\xed\xb0\x808\p{Script_Extensions=Greek}/mdvy;
FuzzerInjectionPoint(2);
const v2 = ([154.0039912770212,1000000000000.0,-2.2250738585072014e-308,-0.9766436831206349,-4.0,845267.5621720497,3.0]).join(v0);
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f3.constructor;
FuzzerInjectionPoint(7);
try { v7(v2); } catch (e) {}
FuzzerInjectionPoint(8);