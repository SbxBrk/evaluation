
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { execution: "async", type: "minor" };

gc(v3);

const t1 = this.WebAssembly.Suspending;

const v9 = new t1(Uint8ClampedArray);

function f10() {

    return v3;

}

v9.constructor = f10;