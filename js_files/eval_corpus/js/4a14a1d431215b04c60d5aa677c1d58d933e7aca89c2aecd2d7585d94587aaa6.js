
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
    switch (v6 & v5) {

        case v5:
FuzzerInjectionPoint(8);
            const v8 = {};
FuzzerInjectionPoint(9);
            break;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0());
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(f0);