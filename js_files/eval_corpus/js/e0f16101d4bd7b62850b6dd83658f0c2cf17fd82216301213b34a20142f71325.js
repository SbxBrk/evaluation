
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {};

function f5() {

    [992.6031831380169,1000000.0,2.2250738585072014e-308,1.7976931348623157e+308,66.6818015136746,-1000000000.0,1000000000000.0,6.775584404055792,1000000000000.0];

    const v9 = Symbol.dispose;

    const v11 = {

        [v9]() {

        },

    };

    using v12 = v11;

    v3[41803] = v3;

    undefined >>> undefined;

    const v16 = { a: -4294967295, a: -163530867 };

    v16.a;

    Math.log2([536870912,4] >> 45324);

    v16.a;

}

f5();

f5();

%OptimizeMaglevOnNextCall(f5);

f5();