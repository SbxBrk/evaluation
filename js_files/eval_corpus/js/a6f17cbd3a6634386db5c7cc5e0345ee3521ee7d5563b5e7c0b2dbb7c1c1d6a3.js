
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [16,-33612,-536870912,4,11646];

function f1(a2) {

    return a2;

}

const v5 = [v0];

new Worker(f1, { arguments: v5, type: "function" });