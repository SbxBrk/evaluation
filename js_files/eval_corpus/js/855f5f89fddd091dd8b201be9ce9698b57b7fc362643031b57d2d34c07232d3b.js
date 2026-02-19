
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f2() {

        const v4 = Symbol.dispose;

        const v6 = {

            [v4]() {

            },

        };

        Math.log(!(+Uint8ClampedArray));

        using v11 = v6;

        return v6;

    }

    f2();

    return f0;

}

const v13 = f0();

f0();

const v16 = /\u{12345}\u{23456}/dvi;

function f17(a18, a19) {

    %OptimizeFunctionOnNextCall(v13);

    v13();

}

v16.toString = f17;

class C21 extends Set {

    [v16] = v16;

}