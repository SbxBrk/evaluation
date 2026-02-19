
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `536870887`;

    const v5 = /a\Sc7n+/mdi;

    v4.match(v5);

    f0(a3, v5, f0);

    return v4;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();