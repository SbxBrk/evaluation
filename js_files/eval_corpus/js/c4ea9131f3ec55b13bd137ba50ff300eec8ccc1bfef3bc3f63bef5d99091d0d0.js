
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-836.5797849714245,7.309893519814984e+307,1000000.0,-774153.756587323,1000000000000.0,0.8327615891943367,-765.492521043781,0.2016419366522807,-1000000.0];

function f2(a3) {

    function f4(a5) {

        return a5;

    }

    f4.e = f4;

    v0.constructor = "7";

    const v7 = Symbol.dispose;

    const v9 = {

        [v7]() {

        },

    };

    using v10 = v9;

    class C11 {

    }

    C11.h = C11;

    return C11;

}

f2(f2(f2));

%OptimizeFunctionOnNextCall(f2);

f2();