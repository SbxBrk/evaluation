
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f3() {

        return a1;

    }

    const v7 = new Worker(f3, { type: "function" });

    v7.onmessage;

    return f0;

}

const v11 = { type: "function" };

new Worker(f0, v11);

function f13(a14, a15) {

    return v11;

}

new Worker(f13, { type: "function" });