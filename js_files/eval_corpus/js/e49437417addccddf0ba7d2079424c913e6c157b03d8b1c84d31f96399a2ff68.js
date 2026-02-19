
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F4() {

        if (!new.target) { throw 'must be called with new'; }

    }

    const t4 = ("-2").__proto__;

    t4.__proto__ = F4;

    return f0;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();