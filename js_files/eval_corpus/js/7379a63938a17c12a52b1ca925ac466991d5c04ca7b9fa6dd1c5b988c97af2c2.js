
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    yield 816583.1565113601;
FuzzerInjectionPoint(3);
    yield* "2147483649";
FuzzerInjectionPoint(4);
    yield* Int8Array;
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f3();
FuzzerInjectionPoint(8);
let v9;
FuzzerInjectionPoint(9);
try { v9 = v8.toArray(Int8Array); } catch (e) {}
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(Int8Array, v9, Int8Array);
FuzzerInjectionPoint(12);