
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
let v2 = 1542698282;
FuzzerInjectionPoint(3);
const v3 = v2--;
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    a6 << a6;
FuzzerInjectionPoint(6);
    v1[a6 ^ v2] ^= -5;
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f4(-5, -5, v1);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(v3, v10, -5);
FuzzerInjectionPoint(13);