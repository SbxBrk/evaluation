
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

}

for (let v4 = 0; v4 < 50; v4++) {

    f0(v4, f0, v4);

}

const v7 = new Uint8ClampedArray(Uint8ClampedArray, f0);

function f8() {

    return f8;

}

const v12 = new Worker(f8, { type: "function" });

v12.postMessage(v7);