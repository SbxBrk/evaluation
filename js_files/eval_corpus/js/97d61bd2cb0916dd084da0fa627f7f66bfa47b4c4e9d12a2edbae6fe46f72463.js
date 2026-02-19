
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v6 = Math.constructor;

    const v7 = v6("flags");

    function f8(a9) {

        return f8;

    }

    Object.defineProperty(v7, "valueOf", { value: f8 });

    return v6;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();