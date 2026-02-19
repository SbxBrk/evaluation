
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];

function f4() {

    const v5 = delete Symbol[v1];

    const v6 = Date.parse();

    const v7 = Date();

    class C9 {

    }

    const v10 = new C9();

    Object.defineProperty(v10, "constructor", { writable: true, configurable: true, value: Date });

    const v11 = v10.toString();

    const v12 = v11.search();

    const v13 = v10.constructor;

    const v14 = v13.name;

    const v15 = v14.valueOf(Symbol, -818002.8789015386, v6, v1, v6);

    const v16 = v15.blink(v15, v7, v7, v11, Date);

    const v17 = v13();

    const v18 = v1.constructor;

    const v19 = v18(v12);

    const t17 = v17.constructor;

    const v22 = t17(v7, v14).constructor;

    class C23 {

    }

    function f24() {

        !C23;

    }

    f24();

    v22(v7, v10);

    const v28 = new C9();

    const v29 = v28.constructor;

    new v29(v29, C9, v16);

    const t30 = v28.constructor;

    const v32 = new t30();

    const t32 = v32.constructor;

    const v34 = new t32(Symbol, v6, f4, v5);

    const v35 = v34.constructor;

    try { v35.create(-818002.8789015386, v11); } catch (e) {}

    const v37 = v28.constructor;

    v37.g = v37;

    Reflect.construct(Date, []).setFullYear(v18, f4, v19);

}

f4();

f4();

%OptimizeMaglevOnNextCall(f4);

f4();