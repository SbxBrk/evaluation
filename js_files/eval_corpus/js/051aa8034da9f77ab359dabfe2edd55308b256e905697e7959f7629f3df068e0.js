
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = /abc?/musg.__proto__;

    return v5.flags.split(v5);

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage("function", v11, Worker);