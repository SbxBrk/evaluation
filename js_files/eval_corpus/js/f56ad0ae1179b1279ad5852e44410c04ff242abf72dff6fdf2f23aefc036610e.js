
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f7() {

    }

    const t3 = -1.7976931348623157e+308;

    [Uint32Array,f7,...BigInt64Array] = t3();

}

new Worker(f1, { type: "function" });