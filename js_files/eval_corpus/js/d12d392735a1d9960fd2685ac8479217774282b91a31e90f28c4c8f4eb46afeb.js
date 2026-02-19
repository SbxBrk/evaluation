
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    f1 = a2;

    const v3 = { 11: Int16Array };

    return a2;

}

new Worker(f1, { type: "function" });