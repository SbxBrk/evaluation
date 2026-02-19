
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9;

function f1(a2, a3, a4) {

    function f5(a6, a7) {

        const v9 = 128 / 128;

        -128;

        v9 ** v0++;

        return a6;

    }

    return eval(v0);

}

new Worker(f1, { type: "function" });