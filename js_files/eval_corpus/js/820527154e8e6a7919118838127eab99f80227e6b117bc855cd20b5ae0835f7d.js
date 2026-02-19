
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = new Float32Array(129);
FuzzerInjectionPoint(3);
    const v5 = v4[58];
FuzzerInjectionPoint(4);
    const v8 = new Uint16Array(6);
FuzzerInjectionPoint(5);
    v8[1] = v8;
FuzzerInjectionPoint(6);
    const t5 = v8[3];
FuzzerInjectionPoint(7);
    t5.valueOf = v5;
FuzzerInjectionPoint(8);
    v4[8] = Uint32Array;
FuzzerInjectionPoint(9);
    return Uint32Array;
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