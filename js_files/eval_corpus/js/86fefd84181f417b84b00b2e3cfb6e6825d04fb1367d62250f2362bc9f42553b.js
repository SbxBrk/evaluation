
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = Symbol.dispose;

    const v4 = {

        [v2]() {

        },

    };

    using v5 = v4;

    const v8 = [{ 1073741825: -1.6992212676582271e+308 }];

    const v9 = { arguments: v8 };

    return v5;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();