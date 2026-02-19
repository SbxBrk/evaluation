
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];

let v2;

try { v2 = v1.lastIndexOf(); } catch (e) {}

function f5() {

    const v6 = delete Symbol[v1];

    const v7 = Date.parse();

    const v8 = Date[42];

    const v9 = Date();

    const v10 = v9 ?? v9;

    class C11 {

    }

    Object.defineProperty(C11, "constructor", { writable: true, configurable: true, value: Date });

    const v12 = C11.constructor;

    const v13 = Date();

    const v14 = C11.toString();

    const v15 = v14.search(v13, v7, f5, v14);

    const v16 = C11.constructor;

    const v17 = v16.name;

    const v18 = v16();

    const t19 = v18.constructor;

    t19(v15);

    v18.constructor;

    const v22 = v9.constructor;

    function f23() {

        const v25 = !(!v2);

        const v27 = (-2444n).toLocaleString();

        v27.localeCompare(v10);

        v27.substring(v25);

        return f5;

    }

    f23();

    v22(v8, v12);

    const v32 = new C11(Symbol, v7, f5, v6);

    try { v32.create(-818002.8789015386, v14); } catch (e) {}

    return ([f23,f23,f23,f23]).concat(v17, v13);

}

f5();

f5();

%OptimizeMaglevOnNextCall(f5);

f5();