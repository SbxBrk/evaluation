
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F5(a7, a8, a9) {

        if (!new.target) { throw 'must be called with new'; }

    }

    Object.defineProperty(("boolean").__proto__, 3, { writable: true, enumerable: true, value: F5 });

    return F5;

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage(Worker, v14);