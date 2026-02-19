
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {

    const v6 = d8.test.FastCAPI;

    const v7 = new v6();

    v7.overloaded_add_all_32bit_int_no_sig(f2, v7, v6, f2, a3, 1073741824, -65537, 1073741824);

    return f2;

}

f2(-65537);