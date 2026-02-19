
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = ("a").__proto__;

    function f6() {

        return a3;

    }

    v5[Symbol.toPrimitive] = f6;

    return a3;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();