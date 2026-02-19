
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10; i7; ~i6, i7--) {

    }

}

const v17 = new Worker(f0, { type: "function" });

v17.getMessage(v17);