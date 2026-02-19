
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(255);

const v3 = v2[247];

function f4(a5, a6, a7) {

    const t3 = d8.test.FastCAPI;

    const v11 = new t3();

    try { v11.test_wasm_memory(v3); } catch (e) {}

    return f4;

}

const t8 = f4();

t8();

%OptimizeFunctionOnNextCall(f4);

f4();