
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v3 = constructor();

    function f4(a5) {

        const v6 = {};

        const t3 = d8.test.FastCAPI;

        const v10 = new t3();

        return v10.is_fast_c_api_object(v6);

    }

    v3.constructor = f4;

    v3.Intl;

    return constructor;

}

f0();

f0(f0);

%OptimizeFunctionOnNextCall(f0);

f0();