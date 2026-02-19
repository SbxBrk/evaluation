
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f2(a3, a4, a5) {

    for (let v6 = 0; v6 < 5; v6++) {

        for (let i = 0; i < 5; i++) {

            typeof F0;

        }

        eval();

    }

    return a5;

}

const v13 = new Worker(f2, { type: "function" });

v13.getMessage(Worker, f2, v13, F0, "function");