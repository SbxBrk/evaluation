
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-59482,65537,-4294967297,-4294967296,-1990044064,-3118,-1528759479,2,65536];

function f1(a2, a3) {

    return a3[typeof v0 === "bigint"];

}

new Worker(f1, { type: "function" });