
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    f0 -= f0;

    for (let v5 = 0; v5 < 10; v5++) {

        function f6() {

        }

        const t5 = 1896;

        t5[v5] = v5;

    }

    a3({});

    return f0;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();