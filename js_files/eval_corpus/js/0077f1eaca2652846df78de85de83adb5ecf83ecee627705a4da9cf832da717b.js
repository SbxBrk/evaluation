
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-11308,-11308];

function f2(a3, a4) {

    typeof -11308 === "boolean";

    return -11308;

}

const v10 = [v1];

new Worker(f2, { arguments: v10, type: "function" });