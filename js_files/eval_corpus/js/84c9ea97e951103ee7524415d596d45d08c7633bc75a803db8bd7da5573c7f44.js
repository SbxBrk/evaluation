
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

}

new F0();

let v7 = new WebAssembly.Memory({ initial: 2, maximum: 62052, address: 'i32' });

v7.grow(1000.0);

function f10(a11) {

    return f10;

}

new Worker(f10, { type: "function" });