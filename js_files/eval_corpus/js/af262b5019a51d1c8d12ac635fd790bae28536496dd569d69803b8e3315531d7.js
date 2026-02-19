
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v3 = constructor(f0, f0);

    function f4(a5) {

        return constructor;

    }

    function f6(a7) {

        const t6 = d8.test.FastCAPI;

        const v11 = new t6();

        v11.copy_string(f4, v11);

        return v11;

    }

    v3.constructor = f6;

    return constructor;

}

f0(f0);

f0();

%OptimizeFunctionOnNextCall(f0);

f0();