
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v5 = (-163530867 ?? -163530867) >>> -12;

    v5 + (v5 / -163530867);

    Math.round(-163530867);

    const v10 = Symbol.dispose;

    const v12 = {

        [v10]() {

        },

    };

    using v13 = v12;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();