
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2716526037877838,-3.0];

function f1() {

    let v2 = [992.6031831380169,1000000.0,2.2250738585072014e-308,1.7976931348623157e+308,66.6818015136746,-1000000000.0,1000000000000.0,6.775584404055792,1000000000000.0];

    const v4 = Symbol.dispose;

    const v6 = {

        [v4]() {

        },

    };

    using v7 = v6;

    v2 *= v0;

    return { __proto__: v7, ...Symbol };

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();