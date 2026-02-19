
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("268435456").repeat(2092);

function f4(a5, a6) {

    return 2092;

}

const v9 = [3,v3];

new Worker(f4, { arguments: v9, type: "function" });