
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v3 = d8.test;

    const v6 = Reflect.construct(BigInt64Array, v3, v3.FastCAPI);

    let v7;

    try { v7 = v6.sum_uint64_as_number(); } catch (e) {}

    return v7;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();