
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmArray();

function f1() {

    function f3(a4) {

        return v0;

    }

    this.onmessage = f3;

    return this;

}

new Worker(f1, { type: "function" });

gc();