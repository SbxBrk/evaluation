
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    const v5 = d8.test.FastCAPI;

    const v6 = new v5();

    return v6.overloaded_add_all_32bit_int_no_sig(f1, v6, v5, f1, a2);

}

f1(1.967412648140705);