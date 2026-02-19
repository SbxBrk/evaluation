
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10;

        i7;

        (() => {

            a3++;

            let v11 = new WebAssembly.Tag({parameters: []});

            i7--;

        })()) {

    }

    return f0;

}

const v18 = new Worker(f0, { type: "function" });

v18.getMessage(f0, v18, Worker, Worker, "function");