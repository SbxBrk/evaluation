
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    yield 816583.1565113601;
FuzzerInjectionPoint(3);
    yield* Int8Array;
FuzzerInjectionPoint(4);
    yield Int32Array;
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f3(f3, 816583.1565113601, 816583.1565113601);
FuzzerInjectionPoint(8);
try { v9.reduce(Int8Array, 816583.1565113601); } catch (e) {}
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(Int32Array, v9, Int32Array);
FuzzerInjectionPoint(11);