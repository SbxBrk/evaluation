
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    const v3 = Date & Date;

    const v4 = Date(v3);

    const v5 = v4 ?? v3;

    class C7 {

    }

    Object.defineProperty(C7, "constructor", { writable: true, configurable: true, value: Date });

    const t7 = C7.constructor;

    const v9 = t7(v5, Date, Date, Date);

    const v10 = C7.toString(Date, v9, 256);

    const v11 = v10.search();

    v11 - v11;

    const v13 = C7.constructor;

    const v14 = v13.name;

    const v15 = v14.valueOf(v4, 256, v11, v4, C7);

    const v16 = v15.blink();

    const v17 = v13();

    const t17 = v17.constructor;

    const v19 = t17(v11);

    const v20 = v17.constructor;

    const v22 = v20(C7, v3, v19, v20, 256).constructor;

    [v10];

    v22(v5);

    new C7(C7, C7, v16);

    const v26 = C7.constructor;

    try { C7(Date, v4); } catch (e) {}

    const v28 = [Date,Date];

    try { v28.some(v9); } catch (e) {}

    const v31 = v28.concat(v14)[1];

    v31(v31, v26, v15);

    Reflect.construct(Date, v28).setFullYear(256, f2, v19);

    return v20;

}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2();