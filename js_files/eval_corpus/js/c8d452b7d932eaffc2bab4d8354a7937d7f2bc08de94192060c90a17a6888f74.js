
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    let v4 = 408;

    while (v4 < 30271) {

        v4++;

    }

    return a2;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage(Worker, f0, Worker, v11);