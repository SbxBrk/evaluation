
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

const v2 = new BigUint64Array(C1);

function f3(a4, a5, a6) {

    function f7(a8) {

        const v12 = d8.test;

        const v13 = v12.FastCAPI;

        a4 <<= v2;

        C1.__proto__;

        const v15 = %WasmStruct();

        const v16 = new v13();

        v16.enforce_range_compare_u32(0, 512);

        return v12;

    }

    %OptimizeFunctionOnNextCall(f7);

    return f7();

}

f3(f3, C1, f3());