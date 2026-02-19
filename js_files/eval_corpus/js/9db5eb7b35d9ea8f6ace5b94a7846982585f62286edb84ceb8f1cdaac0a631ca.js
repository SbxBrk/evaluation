
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i7 = 0, i8 = 10;

        i8;

        (() => {

            i7++ >= "x2Ik";

            let v13 = new WebAssembly.Tag({parameters: []});

            i8--;

        })()) {

    }

    return f0;

}

const v19 = { type: "function" };

const v20 = new Worker(f0, v19);

v20.getMessage(Worker, v20, v19, Worker, v20);