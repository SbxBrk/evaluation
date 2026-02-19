
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const t1 = constructor().AsyncDisposableStack;

    const v5 = new t1(Set);

    ({ f: v5 }).f;

    return f1;

}

const v8 = f1();

f1();

const v10 = /\u{12345}\u{23456}/dvi;

function f11(a12, a13) {

    %OptimizeFunctionOnNextCall(v8);

    v8();

    return a12;

}

v10.toString = f11;

class C15 extends Set {

    [v10] = v10;

}