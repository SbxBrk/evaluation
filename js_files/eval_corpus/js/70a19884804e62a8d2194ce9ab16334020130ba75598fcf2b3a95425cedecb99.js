
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v7 = new Date();

    v7.setUTCMilliseconds(-4294967295);

    const v10 = WeakMap.constructor;

    try { v10(v7); } catch (e) {}

    const v12 = new Date();

    v12.setYear(0);

    return v12.setDate(a3);

}

const v17 = { type: "function" };

const v18 = new Worker(f0, v17);

v18.getMessage(v18, v17, Worker, Worker, v18);