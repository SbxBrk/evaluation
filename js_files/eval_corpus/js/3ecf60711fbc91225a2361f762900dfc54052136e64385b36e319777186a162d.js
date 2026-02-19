
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a1;

}

gc({ execution: "async", type: "minor" }).then(gc);

const t3 = this.WebAssembly.Suspending;

const v13 = new t3(Uint8ClampedArray);

v13.constructor = f0;