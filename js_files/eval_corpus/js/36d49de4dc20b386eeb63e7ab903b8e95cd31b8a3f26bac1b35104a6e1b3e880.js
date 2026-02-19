
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = d8.test.FastCAPI;

const v3 = new t0();

function f5() {

    const v8 = new Float64Array(2470);

    v3.add_all_int32_typed_array(v8);

    return f5;

}

const v10 = f5();

f5();

const v12 = /\u{12345}\u{23456}/dvi;

function f13(a14, a15) {

    %OptimizeFunctionOnNextCall(v10);

    v10();

}

v12.toString = f13;

class C17 extends Set {

    [v12] = v12;

}