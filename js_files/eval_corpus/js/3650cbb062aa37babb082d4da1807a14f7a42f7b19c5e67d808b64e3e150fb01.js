
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {

    function f8(a9) {

        const t2 = -1.7976931348623157e+308;

        t2[0] = 16;

        const v10 = %WasmArray();

        return 1000000000000.0;

    }

    f8(1000.0);

    %PrepareFunctionForOptimization(f8);

    return a5;

}

const v14 = ["function",1000000000000.0,"function"];

new Worker(f4, { arguments: v14, type: "function" });