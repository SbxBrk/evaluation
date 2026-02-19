
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f4(a5) {

        return a1;

    }

    this.onmessage = f4;

    typeof this === "symbol";

    return this;

}

const v12 = new Worker(f0, { type: "function" });

function f13(a14, a15, a16) {

    return v12;

}

const v19 = new Worker(f13, { type: "function" });

v19.terminateAndWait(v19, f13, v19, "function");