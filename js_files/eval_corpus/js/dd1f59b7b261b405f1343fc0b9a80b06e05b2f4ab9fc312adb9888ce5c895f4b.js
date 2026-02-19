
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];

    function f8() {

        const v9 = delete Symbol[v5];

        const v10 = Date(a2);

        let v11;

        try { v11 = v10(); } catch (e) {}

        class C12 {

        }

        const v13 = new C12();

        const v14 = v13.constructor;

        const v15 = v13.toString();

        const v16 = v15.search();

        const v17 = v13.constructor;

        const v19 = !v14;

        const v20 = v11++;

        v20 | v20;

        v19 - 564495835;

        const v23 = v17.name;

        const t19 = v23.constructor;

        t19(v16);

        const v26 = v23.constructor;

        v26(v26, Symbol, v10);

        try { C12.create(-818002.8789015386, v15); } catch (e) {}

        function f29() {

            return f29;

        }

        function f31(a32, a33) {

            return a33;

        }

        Math.valueOf = f31;

        function f34() {

        }

        f34.bind(Symbol, Symbol, v9, -818002.8789015386, v13);

        return v26;

    }

    f8();

    f8();

    %OptimizeMaglevOnNextCall(f8);

    f8();

    for (let i41 = 127, i42 = 10; i42; i42--) {

    }

    return v5;

}

f0(f0, f0, f0);

f0();