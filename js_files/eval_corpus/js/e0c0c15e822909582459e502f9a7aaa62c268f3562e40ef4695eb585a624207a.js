
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v6 = /(?:a+)+(?:foo)*/uds;

    /abc?/musg.flags.replace(v6);

    undefined === 10830 ? undefined : 10830;

    return f0;

}

const v15 = new Worker(f0, { type: "function" });

v15.getMessage();