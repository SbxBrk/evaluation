
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    let v4;

    try { v4 = Float64Array(); } catch (e) {}

    f1(v4, [a3]);

    return f1;

}

new Worker(f1, { type: "function" });