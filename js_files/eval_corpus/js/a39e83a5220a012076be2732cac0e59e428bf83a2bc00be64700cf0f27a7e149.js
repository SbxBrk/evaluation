
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v3 = a1.isPrototypeOf();

    const t1 = d8.test.FastCAPI;

    const v7 = new t1();

    v7.clamp_compare_i64(v3);

    return f0;

}

f0(f0);