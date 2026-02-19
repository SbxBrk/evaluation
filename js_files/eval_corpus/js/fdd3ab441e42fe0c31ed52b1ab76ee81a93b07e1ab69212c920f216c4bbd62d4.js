
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [512,-6562,-2,536870887,4096];

function f2() {

    return f2;

}

const v6 = new Worker(f2, { type: "function" });

Object.defineProperty(v1, 10, { get: Date, set: Symbol });

v6["postMessage"](v1);