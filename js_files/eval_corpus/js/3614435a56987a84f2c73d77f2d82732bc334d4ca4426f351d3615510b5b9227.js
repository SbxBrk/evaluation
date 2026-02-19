
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f6(a7) {

        return f6;

    }

    this.onmessage = f6;

    function f8(a9, a10, a11) {

        return a10;

    }

    const v14 = new Worker(f8, { type: "function" });

    return v14;

}

new Worker(f1, { type: "function" });

const v19 = new Worker(f1, { type: "function" });

v19.terminateAndWait();