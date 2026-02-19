
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = [-1e-15];

    function f5() {

        let v6 = -2.220446049250313e-16;

        v6--;

        Date.parse(v6);

        return a1;

    }

    Object.defineProperty(v4, "valueOf", { writable: true, enumerable: true, value: f5 });

    const v10 = [-1.3391604020224373e+308,0.8339499043413702];

    ({ __proto__: v10 }).splice(v4);

    return f5;

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();