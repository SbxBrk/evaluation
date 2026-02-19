
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];

function* f1(a2, a3, a4) {

    yield* "0X8";

    using v7 = {};

    return "0X8";

}

const v8 = f1();

try { v0.splice(...v8); } catch (e) {}

%OptimizeMaglevOnNextCall(f1);

f1(v8, v0, v0);