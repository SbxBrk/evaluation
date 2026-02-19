
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(512);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    v2[16] = a4;
FuzzerInjectionPoint(4);
    return 512;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f3(f3, Uint8Array);
FuzzerInjectionPoint(7);
f3(f3, v2);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3(v2, v6);
FuzzerInjectionPoint(10);