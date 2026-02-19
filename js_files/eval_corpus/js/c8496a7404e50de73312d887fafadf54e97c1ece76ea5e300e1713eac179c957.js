
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];

function* f1(a2, a3, a4) {

    using v6 = {};

    yield* a4;

    function F7() {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f9(a10) {

        return a10;

    }

    f9(F7);

    return v6;

}

const v12 = f1();

try { v0.splice(...v12); } catch (e) {}

%OptimizeMaglevOnNextCall(f1);

f1();