
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = -1.0;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    const v5 = BigInt(v2);
FuzzerInjectionPoint(5);
    const v6 = ~v5;
FuzzerInjectionPoint(6);
    const v7 = v6 % v5;
FuzzerInjectionPoint(7);
    switch (v7) {

        case v5:
FuzzerInjectionPoint(9);
            const t8 = {};
FuzzerInjectionPoint(10);
            t8.h = v7;
FuzzerInjectionPoint(11);
            break;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0(f0));
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();