
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v7 = new Date();

    v7.setUTCMilliseconds(-4294967295);

    const v10 = WeakMap.constructor;

    try { v10(v7); } catch (e) {}

    const v12 = new Date();

    v12.setMilliseconds(0);

    v12.setDate(-4294967295);

    return f0;

}

const v18 = new Worker(f0, { type: "function" });

v18.getMessage();