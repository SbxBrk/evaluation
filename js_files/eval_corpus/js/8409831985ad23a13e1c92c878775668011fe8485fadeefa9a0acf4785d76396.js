
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    f0 = a1;

    for (let [i5, i6] = (() => {

            -0;

            return [0, 10];

        })();

        i6;

        ) {

    }

    return a1;

}

new Worker(f0, { type: "function" });