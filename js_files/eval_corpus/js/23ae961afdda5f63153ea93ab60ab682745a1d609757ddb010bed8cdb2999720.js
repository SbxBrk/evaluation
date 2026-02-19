
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

class C1 extends f0 {

}

function f2(a3) {

    function f4(a5) {

        const v8 = d8.test.FastCAPI;

        const v9 = new v8();

        v9.overloaded_add_all_32bit_int_no_sig(f4, v9, v8, f4, a5);

        return d8;

    }

    f4();

    return f4;

}

f2(f0);

f2();

%OptimizeFunctionOnNextCall(f2);

f2(f2);