
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    function f6() {

    }

    [Uint32Array,f6,...BigInt64Array] = f6;

}

new Worker(f2, { type: "function" });