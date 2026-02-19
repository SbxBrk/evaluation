
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = new BigUint64Array();

    const t2 = d8.test.FastCAPI;

    const v6 = new t2();

    v6.add_all_uint64_typed_array(v2);

    return v6;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();