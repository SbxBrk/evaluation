
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v10 = {

        p(a3, a4) {

            const v6 = d8.test;

            const v8 = v6.FastCAPI.prototype;

            let v9;

            try { v9 = v8.sum_uint64_as_number(Set, v6, Set, v8, v8); } catch (e) {}

            return v9;

        },

    };

    v10.p();

    return f1;

}

f1();

const v13 = f1();

const v14 = /\u{12345}\u{23456}/dvi;

function f15(a16, a17) {

    %OptimizeFunctionOnNextCall(v13);

    v13();

}

v14.toString = f15;

class C19 extends Set {

    [v14] = v14;

}