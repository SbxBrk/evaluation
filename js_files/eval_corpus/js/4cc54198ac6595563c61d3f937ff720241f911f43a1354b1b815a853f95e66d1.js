
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(518);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    v2[416] = v2;
FuzzerInjectionPoint(4);
    const v6 = new Int8Array(1354);
FuzzerInjectionPoint(5);
    v6[655];
FuzzerInjectionPoint(6);
    v6[1269] = v6;
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);