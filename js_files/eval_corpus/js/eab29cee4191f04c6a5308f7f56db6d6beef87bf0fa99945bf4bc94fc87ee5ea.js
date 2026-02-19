
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v6 = new Worker(f0, { type: "function" });

    for (let v7 = 0; v7 < 5; v7++) {

        v6.postMessage(v7);

    }

    return a2;

}

f0();

f0();