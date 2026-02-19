
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = d8.test.FastCAPI;

const v3 = new t0();

function f5() {

    const v7 = new Float64Array();

    v3.add_all_int32_typed_array(v7);

    return f5;

}

const v9 = f5();

f5();

const v11 = /\u{12345}\u{23456}/dvi;

function f12(a13, a14) {

    %OptimizeFunctionOnNextCall(v9);

    v9();

}

v11.toString = f12;

class C16 extends Set {

    [v11] = v11;

}