
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

class C2 extends F0 {

}

function f5() {

    const v6 = Date & Date;

    const v7 = Date(v6);

    const v8 = v7 ?? v6;

    class C9 {

    }

    Object.defineProperty(C9, "constructor", { writable: true, configurable: true, value: Date });

    const v10 = C9.constructor;

    const v11 = [13437,-29547,-279460372];

    function f12(a13, a14, a15) {

        Int32Array(v11);

        return v10;

    }

    const v18 = v10();

    const v19 = C9.toString(v6, v18, C9);

    const v20 = v19.search();

    const v21 = C9.constructor;

    const v22 = /(zz)/mudg;

    const v23 = /a(?:b)xa\ud808\udf45*/musy;

    const v25 = "f" >> v22;

    class C26 {

    }

    C26[v23] /= v25;

    v21.valueOf(v7, 256, v20);

    const v28 = v21(f5, v11, C26);

    C2.c = v8;

    function f29(a30, a31) {

        return Date;

    }

    f29 >= f29;

    const t34 = v28.constructor;

    t34(C9, v6);

    [v19];

    function f36(a37, a38) {

        return f5;

    }

    f36(f12, f5);

    let v40;

    try { v40 = Date.some(v18); } catch (e) {}

    return v40;

}

f5();

f5();

%OptimizeMaglevOnNextCall(f5);

f5();