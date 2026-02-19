
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f4(a5, a6, a7) {

    yield 816583.1565113601;

    yield* "2147483649";

    yield* Int8Array;

    using v10 = {};

    return yield Int32Array;

}

const v12 = f4(816583.1565113601, Int8Array, Int32Array);

try { v12.reduce(); } catch (e) {}

%OptimizeMaglevOnNextCall(f4);

f4();