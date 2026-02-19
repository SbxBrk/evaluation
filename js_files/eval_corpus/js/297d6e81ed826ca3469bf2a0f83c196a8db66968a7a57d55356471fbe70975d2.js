
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v3 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;

    v3.apply(v3, arguments);

    const v6 = Symbol.dispose;

    const v8 = {

        [v6]() {

        },

    };

    using v9 = v8;

    return f0;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();