
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];

function f5() {

    const v6 = delete Symbol[v2];

    const v7 = Date("o");

    let v8;

    try { v8 = v7(v6); } catch (e) {}

    class C9 {

    }

    const v10 = new C9();

    Object.defineProperty(v10, "constructor", { writable: true, configurable: true, value: Date });

    const t10 = v10.constructor;

    const v12 = t10();

    const v13 = v10.toString();

    const v14 = v13.search();

    const v15 = v10.constructor;

    Math.acos(v12);

    const v19 = !v12;

    v8++;

    "o" % 564495835;

    v19 - 564495835;

    const v23 = v15.name;

    const t21 = v23.constructor;

    t21(v14);

    const v26 = v23.constructor;

    v26(v26, Symbol, v7);

    try { C9.create(-818002.8789015386, v13); } catch (e) {}

    function f29() {

        return f29;

    }

    function f30(a31, a32, a33) {

        return a33;

    }

    f30("o", -818002.8789015386, v7);

    function f35() {

    }

    f35.bind(Symbol, Symbol, v6, -818002.8789015386, v10);

    return f5;

}

f5();

f5();

%OptimizeMaglevOnNextCall(f5);

f5();

for (let i42 = 127, i43 = 10; i43; i43--) {

}