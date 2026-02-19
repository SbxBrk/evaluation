
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 128;

}

f1.toJSON = 128;

const v4 = [f1];

new Worker(f1, { arguments: v4, type: "function" });