
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = this.Float16Array;

    const v7 = new Uint32Array(v5, a3, a2);

    v7.entries();

    function f9() {

        return v7;

    }

    f9.d = f9;

    const v10 = new v5(f0, Uint32Array);

    const v11 = v10.entries();

    v11.next(v11);

    return f0;

}

const v13 = f0(f0, f0, f0);

const v14 = v13();

%OptimizeFunctionOnNextCall(f0);

f0(f0, v14, v13);