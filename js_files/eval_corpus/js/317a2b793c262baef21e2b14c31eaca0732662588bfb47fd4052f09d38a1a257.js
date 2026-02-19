
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(6);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v7 = new Int8Array(1354);
FuzzerInjectionPoint(4);
    v2[v7[921]] %= 6;
FuzzerInjectionPoint(5);
    return Uint16Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3(f3());
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3(Uint16Array);
FuzzerInjectionPoint(10);