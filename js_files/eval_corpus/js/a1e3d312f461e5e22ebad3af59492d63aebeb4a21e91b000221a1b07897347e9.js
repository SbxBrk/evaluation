
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1,23135,8,-435069293,257,10,-4294967296];

const v6 = new Worker(Uint8Array, { type: "function" });

function f7() {

    [-1000.0,-655552.0132400757];

    try { v6.postMessage(v0, 7); } catch (e) {}

    return "function";

}

f7();

f7();

%OptimizeMaglevOnNextCall(f7);

f7();