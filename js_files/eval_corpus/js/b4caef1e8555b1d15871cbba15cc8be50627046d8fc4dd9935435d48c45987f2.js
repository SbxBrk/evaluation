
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

    const v7 = { a: -4294967295 };

    let v8 = [536870912,4];

    Math - Math;

    v8--;

    const v12 = v7.a;

    -v12;

    return v12 >= v12;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();