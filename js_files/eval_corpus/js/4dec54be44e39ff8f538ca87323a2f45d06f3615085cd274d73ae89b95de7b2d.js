
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    for (let i = 0; i < 10; i++) {

        let v6 = new Uint32Array(3127);

        v6 ^ v6;

        ++v6;

        v6 ^ !v6;

    }

    return 3127;

}

const v14 = new Worker(f1, { type: "function" });

v14.getMessage(Worker, v14);