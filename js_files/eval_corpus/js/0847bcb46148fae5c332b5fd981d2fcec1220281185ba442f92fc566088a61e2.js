
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f5(a6) {

        a3 && a1;

        return a3;

    }

    this.onmessage = f5;

    return a3;

}

const v11 = new Worker(f0, { type: "function" });

try {

    const v12 = [v11];

    v11.postMessage(v12, v12);

} catch(e14) {

}