
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        const v8 = d8.test.FastCAPI;

        const v9 = new v8();

        v9.overloaded_add_all_32bit_int_no_sig(f4, v9, v8, f4, a5);

    }

    const v11 = new f4();

    return v11.constructor();

}

f0();

f0();

%OptimizeFunctionOnNextCall(f0);

f0();