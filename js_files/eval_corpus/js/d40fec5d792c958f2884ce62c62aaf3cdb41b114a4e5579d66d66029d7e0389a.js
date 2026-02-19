
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [154.0039912770212,1000000000000.0,-2.2250738585072014e-308,-0.9766436831206349,-4.0,845267.5621720497,3.0];
FuzzerInjectionPoint(2);
const v1 = v0.join(v0);
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f2.constructor;
FuzzerInjectionPoint(7);
try { v6(v1); } catch (e) {}
FuzzerInjectionPoint(8);