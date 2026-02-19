
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(256);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v7 = new Int8Array(1354);
FuzzerInjectionPoint(4);
    v2[v7[921]] %= 256;
FuzzerInjectionPoint(5);
    return 1354;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f3();
FuzzerInjectionPoint(8);
f3(Uint16Array);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v9);
FuzzerInjectionPoint(11);