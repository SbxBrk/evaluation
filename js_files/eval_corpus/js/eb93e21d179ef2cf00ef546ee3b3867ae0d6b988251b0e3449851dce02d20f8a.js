
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F4(a6, a7) {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f8(a9, a10) {

        return Array(2788);

    }

    Object.defineProperty(F4, "valueOf", { writable: true, configurable: true, enumerable: true, value: f8 });

    for (let i = 0; i < 50; i++) {

        F4 | 3;

    }

    return f0;

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage();