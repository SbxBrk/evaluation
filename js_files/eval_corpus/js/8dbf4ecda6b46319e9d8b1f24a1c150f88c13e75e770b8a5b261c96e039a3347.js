
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        return f4;

    }

    function f5(a6, a7, a8) {

        const t5 = a8.constructor;

        const v10 = t5();

        const t7 = v10.constructor;

        t7(v10);

        return f0;

    }

    return f5(f4, f4, f5);

}

const v16 = { type: "function" };

const v17 = new Worker(f0, v16);

v17.getMessage(v17, f0, v17, "function", v16);