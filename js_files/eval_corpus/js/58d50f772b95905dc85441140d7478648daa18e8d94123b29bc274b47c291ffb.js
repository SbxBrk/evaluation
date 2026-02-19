
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    let v6 = 408;

    if (34965) {

        delete a4?.f;

    }

    while (30271) {

        v6++;

    }

    return a4;

}

new Worker(f2, { type: "function" });