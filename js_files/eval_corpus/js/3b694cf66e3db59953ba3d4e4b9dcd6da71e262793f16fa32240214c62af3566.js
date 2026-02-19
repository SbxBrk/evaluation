
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v10 = {

        p(a3, a4) {

            const t0 = d8.test.FastCAPI;

            const v8 = new t0();

            v8.add_32bit_int();

        },

    };

    v10.p();

    return f1;

}

const v12 = f1();

f1();

const v14 = /\u{12345}\u{23456}/dvi;

function f15(a16, a17) {

    %OptimizeFunctionOnNextCall(v12);

    v12();

}

v14.toString = f15;

class C19 extends Set {

    [v14] = v14;

}