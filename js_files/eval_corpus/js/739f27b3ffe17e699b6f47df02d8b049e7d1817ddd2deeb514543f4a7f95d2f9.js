
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    let v1 = WebAssembly.JSTag;

    return v1;

}

const v3 = f0().type();

const t5 = f0().constructor;

new t5(v3);