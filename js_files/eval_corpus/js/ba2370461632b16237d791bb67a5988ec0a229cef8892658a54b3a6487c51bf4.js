
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F5() {

        if (!new.target) { throw 'must be called with new'; }

        this.constructor = Array;

    }

    const v7 = new F5();

    const t6 = v7.constructor;

    t6[Symbol.species] = Array;

    return f0;

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();