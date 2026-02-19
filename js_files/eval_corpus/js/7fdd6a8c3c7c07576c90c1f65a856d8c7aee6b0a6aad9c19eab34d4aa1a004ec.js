
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f5() {

        return "async";

    }

    const t4 = f5.constructor;

    t4("async");

    return a2;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();