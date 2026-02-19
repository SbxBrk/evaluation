
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().AsyncDisposableStack;

const v3 = new v2();

function f4(a5, a6, a7) {

    const v8 = { __proto__: v3 };

    return a7;

}

f4(constructor, constructor, v2);

f4(f4, constructor, v2);

%OptimizeFunctionOnNextCall(f4);

f4();