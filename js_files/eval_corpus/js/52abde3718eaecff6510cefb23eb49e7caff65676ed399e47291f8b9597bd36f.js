
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2(a3) {

    for (const v4 in "boolean") {

        const v5 = C1[v4];

        v5 ?? v5;

    }

    const v8 = Symbol.dispose;

    const v10 = {

        [v8]() {

        },

    };

    using v11 = v10;

    return a3;

}

f2("boolean");

f2(f2);

%OptimizeFunctionOnNextCall(f2);

f2();