
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = ("toPrimitive").__proto__;

    function f6(a7) {

        return a7;

    }

    v5[Symbol.matchAll] = f6;

    return a1;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();