
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v5 = 0; v5 < 10; v5++) {

        let {...v6} = BigUint64Array;

    }

    return f0;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage();