
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        return a3;

    }

    %PrepareFunctionForOptimization(f4);

    return a2;

}

const v8 = { type: "function" };

const v9 = new Worker(f0, v8);

v9.getMessage(v8, Worker, v8, "function");