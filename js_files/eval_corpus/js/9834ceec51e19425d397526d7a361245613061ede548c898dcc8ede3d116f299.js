
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    using v6 = v5;

    function f7(a8, a9, a10, a11) {

        try { a9.__defineGetter__(-315.56273275112926, a8, a8); } catch (e) {}

        try { a9.valueOf(Symbol); } catch (e) {}

        try { a9(v5); } catch (e) {}

    }

    const v15 = f7();

    v15 / v15;

    const v17 = v15 || v15;

    v17 != v17;

    return v5;

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();