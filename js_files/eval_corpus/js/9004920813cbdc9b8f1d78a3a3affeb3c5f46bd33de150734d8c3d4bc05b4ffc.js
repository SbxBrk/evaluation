
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3, a4) {

    const v6 = this.Float16Array;

    const v7 = new v6(a2, v6);

    function f8(a9, a10) {

        C0 != v7;

        return f8;

    }

    v7[4] = v7;

    return C0;

}

f1(C0, f1, f1);

f1();

%OptimizeFunctionOnNextCall(f1);

f1();