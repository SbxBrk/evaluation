
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 3;

function f2(a3, a4) {

    let v6 = WeakSet(a3);

    v6 = v6;

    v1 |= 5;

    return a4;

}

new Worker(f2, { type: "function" });