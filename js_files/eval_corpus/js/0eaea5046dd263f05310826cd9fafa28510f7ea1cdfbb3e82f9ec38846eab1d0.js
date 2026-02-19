
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v6 = d8.test;

    const t2 = v6.FastCAPI;

    const v8 = new t2();

    v8.add_all_no_options(f1, a2, a2);

    return v6;

}

f1(1838586003);