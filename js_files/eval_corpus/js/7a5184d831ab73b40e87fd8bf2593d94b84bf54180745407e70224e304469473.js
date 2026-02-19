
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

function f2() {

    const v4 = Symbol.dispose;

    v4.description.blink(f0);

    const v8 = {

        [v4]() {

        },

    };

    v8.d = v8;

    using v9 = v8;

    const v10 = f0.call(-2.0);

    const v12 = ~{};

    v12 >>> v12;

    return v10;

}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2();