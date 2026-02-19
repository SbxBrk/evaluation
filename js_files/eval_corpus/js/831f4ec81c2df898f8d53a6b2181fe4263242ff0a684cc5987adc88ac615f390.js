
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-651.4767183303024,-2.1005609188730552e+307];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return Int32Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
WeakMap.toString = f2;
FuzzerInjectionPoint(6);
const v5 = constructor();
FuzzerInjectionPoint(7);
try { v5.SuppressedError(v0, v0, WeakMap); } catch (e) {}
FuzzerInjectionPoint(8);