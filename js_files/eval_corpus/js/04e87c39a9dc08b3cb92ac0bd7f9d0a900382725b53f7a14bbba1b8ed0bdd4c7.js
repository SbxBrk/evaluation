
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.220446049250313e-16,0.5385632188467618,-2.0,963275.6361907071,0.7222420455874449,0.7060515131181315,0.8105514071386268];
FuzzerInjectionPoint(2);
function* f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    const v9 = yield 816583.1565113601;
FuzzerInjectionPoint(4);
    yield* "2147483649";
FuzzerInjectionPoint(5);
    yield* v0;
FuzzerInjectionPoint(6);
    yield* Int8Array;
FuzzerInjectionPoint(7);
    yield Int32Array;
FuzzerInjectionPoint(8);
    return v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);