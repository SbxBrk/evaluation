
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(127);
FuzzerInjectionPoint(2);
let v4;
FuzzerInjectionPoint(3);
try { v4 = Float64Array(127, 127, 127); } catch (e) {}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    v2[9] ^= v4;
FuzzerInjectionPoint(6);
    return f5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);