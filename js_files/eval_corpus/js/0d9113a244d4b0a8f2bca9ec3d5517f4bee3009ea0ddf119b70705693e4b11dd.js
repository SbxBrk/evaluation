
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    using v6 = v5;

    const v8 = { a: -4294967295 };

    let v9 = v8.a;

    v9--;

    [536870912,4] >> 45324;

    const v14 = v8.a;

    v14 === v14;

    const v16 = v14 | v14;

    v16 - v16;

    v8.b = v8;

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();