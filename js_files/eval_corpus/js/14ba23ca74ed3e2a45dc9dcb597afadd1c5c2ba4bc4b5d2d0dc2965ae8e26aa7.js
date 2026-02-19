
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4096;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    class C3 {

    }
FuzzerInjectionPoint(6);
    for (const v4 in C3) {
FuzzerInjectionPoint(7);
        C3[v4] /= v0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return C3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();