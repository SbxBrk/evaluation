
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f6(a7) {

        return a7;

    }

    this.onmessage = f6;

    return f1;

}

new Worker(f1, { type: "function" });

const v12 = new Worker(f1, { type: "function" });

v12.terminateAndWait();