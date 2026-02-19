
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /(\2)(\1)/muiy;

    function f5(a6) {

        v4.test(a6);

        return f0;

    }

    const v8 = f5();

    f5(a2);

    return v8;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();