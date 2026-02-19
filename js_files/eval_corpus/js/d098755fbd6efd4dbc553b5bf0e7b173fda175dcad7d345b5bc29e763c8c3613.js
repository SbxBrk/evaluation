
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        return f4;

    }

    for (let v6 = 0; v6 < 5; v6++) {

        new Worker(f4, { type: "function" });

    }

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();