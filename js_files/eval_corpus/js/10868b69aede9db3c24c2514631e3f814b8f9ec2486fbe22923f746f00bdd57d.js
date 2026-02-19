
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    const t1 = d8.test.FastCAPI;

    const v6 = new t1();

    return v6.overloaded_add_all_32bit_int_no_sig(f1, a2);

}

f1(169234.51306518493);