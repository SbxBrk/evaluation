
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1318,6,2,2147483648];

const v1 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];

function* f2(a3, a4, a5) {

    a3 ?? a3;

    a4 ?? a4;

    const v8 = {};

    yield* v1;

    function f9() {

        return v8;

    }

    let [v10,v11,v12] = v0;

    using v13 = v8;

    function F14() {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f16(a17) {

        return a5;

    }

    f16(F14);

    return v12;

}

const v19 = f2();

try { v1.splice(...v19); } catch (e) {}

%OptimizeMaglevOnNextCall(f2);

f2(v1, v19, v1);