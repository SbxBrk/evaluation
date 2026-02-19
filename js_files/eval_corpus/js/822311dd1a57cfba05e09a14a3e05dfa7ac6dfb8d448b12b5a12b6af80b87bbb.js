
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v6 = ~Math.log2([536870912,4]);
FuzzerInjectionPoint(3);
    let v7 = 0;
FuzzerInjectionPoint(4);
    do {
FuzzerInjectionPoint(5);
        const t4 = 6.809690776979981;
FuzzerInjectionPoint(6);
        t4[2] = 6.809690776979981;
FuzzerInjectionPoint(7);
        v6 += 127;
FuzzerInjectionPoint(8);
        Math.f = v7;
FuzzerInjectionPoint(9);
        v7++;
FuzzerInjectionPoint(10);
    } while (v7 < 1)
FuzzerInjectionPoint(11);
    return 6.809690776979981;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);