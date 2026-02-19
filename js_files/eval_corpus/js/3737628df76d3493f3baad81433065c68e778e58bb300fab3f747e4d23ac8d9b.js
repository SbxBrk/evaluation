
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const t1 = d8.test.FastCAPI;

    const v8 = new t1();

    v8.add_all_no_options(f1, a2, a2);

    return f1;

}

f1(7.190888415881166e+306);