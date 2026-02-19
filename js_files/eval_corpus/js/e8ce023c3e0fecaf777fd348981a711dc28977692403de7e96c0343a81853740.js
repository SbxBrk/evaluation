
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.join(v1); } catch (e) {}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    return Math.fround(v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f3();
FuzzerInjectionPoint(8);
f3(v9, Uint32Array, v9);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v2, f3, v2);
FuzzerInjectionPoint(11);