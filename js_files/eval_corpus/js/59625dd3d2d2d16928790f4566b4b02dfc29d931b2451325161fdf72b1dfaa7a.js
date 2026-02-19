
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i = 0; i < 10; i++) {

        Int8Array[268435439] **= 3;

    }

    return a1;

}

const v9 = new Worker(f0, { type: "function" });

v9.getMessage("function", f0, Worker, v9, v9);