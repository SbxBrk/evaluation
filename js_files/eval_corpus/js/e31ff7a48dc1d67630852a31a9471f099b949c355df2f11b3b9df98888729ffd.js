
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    function f2(a3, a4, a5) {

        const v7 = new Date();

        v7.toLocaleDateString();

        return a1;

    }

    new Worker(f2, { type: "function" });

    return a1;

}

const v13 = f0(f0);

v13(v13, f0, v13);

f0();