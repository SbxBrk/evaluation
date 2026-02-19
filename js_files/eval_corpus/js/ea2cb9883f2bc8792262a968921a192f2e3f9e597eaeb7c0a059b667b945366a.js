
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f4(a5) {

        const v6 = f0(f0);

        v6[v6];

        return f4;

    }

    this.onmessage = f4;

    return f0;

}

new Worker(f0, { type: "function" });