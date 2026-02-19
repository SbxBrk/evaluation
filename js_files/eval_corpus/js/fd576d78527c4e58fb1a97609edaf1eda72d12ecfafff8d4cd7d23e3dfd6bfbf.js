
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = /(?:a?)+/mdgi;

    function F6(a8, a9, a10, a11) {

        if (!new.target) { throw 'must be called with new'; }

        a9.e = a9;

    }

    new F6(9, v5);

    function f13(a14, a15, a16) {

        return a14;

    }

    return f13.name.replace(v5);

}

const v22 = new Worker(f0, { type: "function" });

v22.getMessage(Worker);