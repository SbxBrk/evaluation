
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v3 = constructor(f0);

    function f4(a5) {

        const v6 = [9007199254740990,-9007199254740990,256];

        try { v6.reduceRight(a5); } catch (e) {}

    }

    f4(f4);

    function f9(a10) {

        const v11 = {};

        const t8 = d8.test.FastCAPI;

        const v15 = new t8();

        return v15.is_fast_c_api_object(v11);

    }

    v3.constructor = f9;

    return f9;

}

f0(f0(f0));

%OptimizeFunctionOnNextCall(f0);

f0();