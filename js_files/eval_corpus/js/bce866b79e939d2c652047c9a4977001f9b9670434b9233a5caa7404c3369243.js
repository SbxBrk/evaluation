
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = new SharedArrayBuffer(a1, a2);

    function f6() {

        return SharedArrayBuffer;

    }

    const v10 = new Worker(f6, { type: "function" });

    v10.postMessage(v5);

    return a2;

}

const v15 = new Worker(f0, { type: "function" });

v15.getMessage();