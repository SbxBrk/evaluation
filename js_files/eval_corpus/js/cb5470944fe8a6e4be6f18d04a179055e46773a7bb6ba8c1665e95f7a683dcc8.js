
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {

    const v5 = undefined > undefined;

    const v9 = {

        p(a7, a8) {

            return this;

        },

        h: "FK",

        15: 4.207808696926721e+307,

    };

    v9.c = v9;

    v9.f = v9;

    function f11() {

        return 4.207808696926721e+307;

    }

    const v13 = Symbol.dispose;

    const v15 = {

        a: v5,

        [v13]() {

        },

    };

    using v16 = v15;

    function f17(a18) {

        return a18;

    }

    Object.defineProperty(this, 10, { configurable: true, enumerable: true, get: f11, set: f17 });

    return f17;

}

f2(4.207808696926721e+307);

f2("FK");

%OptimizeFunctionOnNextCall(f2);

f2();