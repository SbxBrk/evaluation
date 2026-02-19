
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    let v5;

    try { v5 = Uint8ClampedArray(a2, a2); } catch (e) {}

    function f6() {

        const t4 = d8.test.FastCAPI;

        const v10 = new t4();

        v10.fast_attribute;

        const v12 = [2.220446049250313e-16,-1.0];

        try { v12.every(v5); } catch (e) {}

        return v10;

    }

    const v14 = /\u{12345}\u{23456}/dvi;

    function f15(a16, a17) {

        %OptimizeFunctionOnNextCall(f6);

        f6();

    }

    v14.toString = f15;

    class C19 extends Set {

        [v14] = v14;

    }

    return f15;

}

f1(f1, f1());