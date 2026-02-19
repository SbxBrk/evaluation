
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v6 = d8.test.FastCAPI;

    const v7 = new v6();

    try {

        v7.throw_no_fallback();

    } catch(e9) {

    }

    return v6;

}

const v10 = f0();

const v11 = f0();

%OptimizeFunctionOnNextCall(f0);

f0(v10, f0, v11);