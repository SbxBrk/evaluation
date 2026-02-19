
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("63515").constructor;

const v3 = v2.fromCodePoint("63515", 12);

function f4(a5, a6, a7) {

    return v2;

}

const v10 = ["function",v3];

new Worker(f4, { arguments: v10, type: "function" });