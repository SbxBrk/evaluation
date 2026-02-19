
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {

    const v5 = Date(2219);

    let v6;

    try { v6 = v5(); } catch (e) {}

    class C7 {

    }

    Object.defineProperty(C7, "constructor", { writable: true, configurable: true, value: Date });

    const v8 = C7.constructor;

    const v9 = v8();

    const v10 = C7.toString(-818002.8789015386, 2219);

    const v11 = v10.search();

    const v12 = C7.constructor;

    const v13 = v12.name;

    const v16 = new Float32Array(v8, v12, v6);

    const v18 = new BigUint64Array();

    function f19() {

        const v20 = v18.length;

        v16.copyWithin(2219, 3354, v20);

        return [v20];

    }

    f19();

    const v24 = v12();

    const v25 = v24.constructor;

    function f26() {

        return v24;

    }

    f26();

    function f28(a29, a30, a31) {

        return Int16Array;

    }

    f28(v25, f19, v5);

    v25(v11);

    const t30 = v24.constructor;

    t30(v9, Int16Array, 2219, Int16Array, Int16Array, v6);

    new C7(C7, C7, v13, Date, v5);

    try { C7.create(-818002.8789015386, v10); } catch (e) {}

    return -818002.8789015386;

}

f4();

f4();

%OptimizeMaglevOnNextCall(f4);

f4();