
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5, a6) {

        return a6;

    }

    const t4 = Math.constructor;

    const t5 = t4("flags");

    t5[Symbol.toPrimitive] = f4;

    return "flags";

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();