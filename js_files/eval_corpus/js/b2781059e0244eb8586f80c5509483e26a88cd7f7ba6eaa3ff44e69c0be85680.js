
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a||bcU*/mudy;

const v2 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];

function f5() {

    const v6 = delete Symbol[v2];

    const v7 = Date.parse();

    const v8 = v7 >>> v7;

    const v9 = v8 & v8;

    let v10 = Date();

    let v11;

    try { v11 = v10(v9); } catch (e) {}

    class C12 {

    }

    const v13 = new C12();

    Object.defineProperty(v13, "constructor", { writable: true, configurable: true, value: Date });

    const t14 = v13.constructor;

    const v15 = t14(v10, v9);

    const v16 = v13.toString();

    const v17 = v16.search();

    try { v16.startsWith(v0, v6, v9, v8, v10); } catch (e) {}

    v10 = v11;

    const v19 = v13.constructor;

    v19(v17);

    const v21 = new C12();

    const v22 = v21.constructor;

    new v22(v22, C12, v19, v8);

    function f24() {

        return f24;

    }

    try { (-818002.8789015386).some(v15); } catch (e) {}

    function f26() {

    }

    f26.bind();

    return f5;

}

f5();

f5();

%OptimizeMaglevOnNextCall(f5);

f5();