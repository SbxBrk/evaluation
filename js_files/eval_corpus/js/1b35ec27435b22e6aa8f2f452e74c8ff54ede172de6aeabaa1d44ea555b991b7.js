
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    const v11 = {

        get f() {

            const t0 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];

            t0.length = 19140;

            JSON.stringify(this);

            return a5;

        },

    };

    const v12 = { ...v11 };

    return a3;

}

new Worker(f2, { type: "function" });

new Worker(f2, { type: "function" });