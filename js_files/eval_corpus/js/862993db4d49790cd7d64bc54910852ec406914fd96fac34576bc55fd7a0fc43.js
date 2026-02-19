
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    function f5() {

        class C6 {

        }

        const t4 = d8.test.FastCAPI;

        const v10 = new t4();

        try { v10.add_all_uint64_typed_array(C6); } catch (e) {}

        const v12 = [2.220446049250313e-16,-1.0];

        let v13;

        try { v13 = v12.every(Uint8ClampedArray); } catch (e) {}

        return v13;

    }

    const v14 = /\u{12345}\u{23456}/dvi;

    function f15(a16, a17) {

        %OptimizeFunctionOnNextCall(f5);

        f5();

    }

    v14.toString = f15;

    class C19 extends Set {

        [v14] = v14;

    }

    return f15;

}

f1(f1(Set, f1), Set);