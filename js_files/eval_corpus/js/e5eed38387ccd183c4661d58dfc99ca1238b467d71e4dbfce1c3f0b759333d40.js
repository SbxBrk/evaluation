
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    a2.d = f1;

    const v6 = Array();

    const t3 = d8.test.FastCAPI;

    const v11 = new t3();

    v11.is_fast_c_api_object(2147483648);

    v6[104] = v6;

    try { v6.findIndex(f1); } catch (e) {}

    return a3;

}

const v14 = f1(f1, Int8Array);

%OptimizeFunctionOnNextCall(f1);

f1(v14);