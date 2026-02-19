
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [536870912,4];
FuzzerInjectionPoint(3);
    v2[7] = 6.832527073193283;
FuzzerInjectionPoint(4);
    const v3 = v2[5];
FuzzerInjectionPoint(5);
    const v4 = v3 ?? f1;
FuzzerInjectionPoint(6);
    const v7 = new Uint8ClampedArray(491);
FuzzerInjectionPoint(7);
    v7[461] = v3;
FuzzerInjectionPoint(8);
    v4 ?? v4;
FuzzerInjectionPoint(9);
    return 491;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);