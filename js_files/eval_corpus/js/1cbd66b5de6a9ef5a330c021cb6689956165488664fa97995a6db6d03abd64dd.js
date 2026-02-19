
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v3 = new BigInt64Array(1259);

    const t2 = d8.test.FastCAPI;

    const v7 = new t2();

    return v7.add_all_uint64_typed_array(v3);

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();