
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5(a6) {

        const v9 = d8.test.FastCAPI;

        const v10 = new v9();

        return v10.overloaded_add_all_32bit_int_no_sig(f5, v10, v9, f5, a6);

    }

    f5(f5);

    f5();

    f5(f5);

    for (const v15 in 4.0) {

    }

    return f5;

}

const v16 = f1();

const v17 = f1();

%OptimizeFunctionOnNextCall(f1);

f1(v16, f1, v17);