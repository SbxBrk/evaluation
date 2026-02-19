
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1318,6,2,2147483648];

const v1 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];

function* f2(a3, a4, a5) {

    const v6 = {};

    function f7(a8, a9) {

        return a8;

    }

    v6[Symbol.dispose] = f7;

    yield* v1;

    let [v12,v13,v14] = v0;

    using v15 = v6;

    function F16() {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f18(a19) {

    }

    f18(F16);

    return v14;

}

v1.splice(...f2());

%OptimizeMaglevOnNextCall(f2);

f2();