
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];

function* f2(a3, a4, a5) {

    const v6 = {};

    function f7() {

        return v6;

    }

    v6[Symbol.dispose] = f7 &= Float64Array;

    using v10 = v6;

    return v6;

}

const v11 = f2(f2, f2, f2);

try { v1.splice(...v11); } catch (e) {}