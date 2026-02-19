
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

const v2 = /\cAJh(x)(x)(x)\2+/dvsg;

function f4() {

    for (let v5 = 0; v5 < 5; v5++) {

    }

    const v11 = {

        p(a7, a8) {

            return v2["test"]("test");

        },

    };

    v11.p();

    v11["p"]();

    const v17 = F0 ^ 8492;

    v17 * 8492;

    1.2496186321170897e+307 - v17;

    return f4;

}

const v20 = f4();

f4();

const v22 = /\u{12345}\u{23456}/dvi;

function f23(a24, a25) {

    %OptimizeFunctionOnNextCall(v20);

    v20();

}

v22.toString = f23;

class C27 extends Set {

    [v22] = v22;

}