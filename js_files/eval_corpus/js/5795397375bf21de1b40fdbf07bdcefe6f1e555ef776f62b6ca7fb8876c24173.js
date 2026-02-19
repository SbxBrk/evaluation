
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(257);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        v2[v4] = v4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return 257;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);