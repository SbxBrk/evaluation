
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = Array(103);
FuzzerInjectionPoint(3);
    v4[103] = -0.0;
FuzzerInjectionPoint(4);
    const v6 = v4[7];
FuzzerInjectionPoint(5);
    g = v6;
FuzzerInjectionPoint(6);
    switch (v4) {

        case -7407:
FuzzerInjectionPoint(8);
            const v8 = %WasmArray();
FuzzerInjectionPoint(9);
            break;
FuzzerInjectionPoint(10);
        case v6:
FuzzerInjectionPoint(11);
            break;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return 103;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();