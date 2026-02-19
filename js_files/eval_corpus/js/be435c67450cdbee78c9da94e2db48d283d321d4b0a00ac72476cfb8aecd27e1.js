
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const t1 = this.DisposableStack;

    const v6 = new t1();

    function f8() {

        BigUint64Array.apply = v6;

        BigUint64Array.apply();

        return f0;

    }

    try { f8(); } catch (e) {}

    return f0;

}

const v11 = f0();

const v12 = f0();

%OptimizeFunctionOnNextCall(f0);

f0(v11, v11, v12);