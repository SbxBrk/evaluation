
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2(a3) {

    for (const v4 in "boolean") {

        C1[v4];

    }

    const v7 = Symbol.dispose;

    const v9 = {

        [v7]() {

        },

    };

    using v10 = v9;

    return "boolean";

}

f2("boolean");

f2();

%OptimizeFunctionOnNextCall(f2);

f2(C1);