
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();

function f3() {

    let [v4] = v2;

    class C5 {

    }

    function f6(a7, a8) {

        const t6 = { b: C5 };

        t6[1787575156] |= 1073741824;

        const v11 = Symbol.dispose;

        const v13 = {

            [v11]() {

            },

        };

        using v14 = v13;

        return C5;

    }

    f6(v4, v4);

    return f3;

}

const v16 = f3();

v16();

const v18 = /\u{12345}\u{23456}/dvi;

function f19(a20, a21) {

    %OptimizeFunctionOnNextCall(v16);

    v16();

}

v18.toString = f19;

class C23 extends Set {

    [v18] = v18;

}