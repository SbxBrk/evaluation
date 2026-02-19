
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v5 = { ...ArrayBuffer, maxByteLength: 64 };

    function f6() {

        return f6;

    }

    Object.defineProperty(/(?<=)/mvi, "constructor", { configurable: true, enumerable: true, value: f6 });

}

new Worker(f0, { type: "function" });

function f12(a13, a14, a15) {

    return a13;

}

new Worker(f12, { type: "function" });