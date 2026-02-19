
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    yield 816583.1565113601;
FuzzerInjectionPoint(3);
    yield* "2147483649";
FuzzerInjectionPoint(4);
    yield* Int8Array;
FuzzerInjectionPoint(5);
    yield Int32Array;
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f4(816583.1565113601, Int8Array, 816583.1565113601);
FuzzerInjectionPoint(9);
try { v10.reduce(); } catch (e) {}
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);