
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    v2[64] %= 6;
FuzzerInjectionPoint(4);
    new ArrayBuffer(a5, v2);
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(64);
FuzzerInjectionPoint(8);
f4(64);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(10);
f4(f4);
FuzzerInjectionPoint(11);