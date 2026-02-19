
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {
FuzzerInjectionPoint(2);
    const v5 = Date();
FuzzerInjectionPoint(3);
    let v6;
FuzzerInjectionPoint(4);
    try { v6 = v5(); } catch (e) {}
FuzzerInjectionPoint(5);
    class C7 {

    }
FuzzerInjectionPoint(7);
    Object.defineProperty(C7, "constructor", { writable: true, configurable: true, value: Date });
FuzzerInjectionPoint(8);
    const v8 = C7.constructor;
FuzzerInjectionPoint(9);
    const v9 = v8();
FuzzerInjectionPoint(10);
    const v10 = C7.toString();
FuzzerInjectionPoint(11);
    const v11 = v10.search(C7, v10, v10);
FuzzerInjectionPoint(12);
    const v12 = C7.constructor;
FuzzerInjectionPoint(13);
    const v13 = v12.name;
FuzzerInjectionPoint(14);
    const v14 = v13.blink(v13);
FuzzerInjectionPoint(15);
    const v15 = v12();
FuzzerInjectionPoint(16);
    const v16 = v15.constructor;
FuzzerInjectionPoint(17);
    const v18 = Array();
FuzzerInjectionPoint(18);
    function f19(a20, a21) {
FuzzerInjectionPoint(19);
        const v22 = { __proto__: v18 };
FuzzerInjectionPoint(20);
        return a20;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v23 = f19 >= f19;
FuzzerInjectionPoint(23);
    const v24 = f19(v16, Date);
FuzzerInjectionPoint(24);
    try { v24.findLast(v23); } catch (e) {}
FuzzerInjectionPoint(25);
    v16(Date, Date, v16, Date, Date, v8);
FuzzerInjectionPoint(26);
    v16(v11);
FuzzerInjectionPoint(27);
    const t24 = v15.constructor;
FuzzerInjectionPoint(28);
    t24(v9, Int16Array, 2219, Int16Array, Int16Array, v6);
FuzzerInjectionPoint(29);
    new C7(C7, C7, v14, Date, v5);
FuzzerInjectionPoint(30);
    try { C7.create(-818002.8789015386, v10); } catch (e) {}
FuzzerInjectionPoint(31);
    return ([f4,f4,f4]).concat(v13);
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f4();
FuzzerInjectionPoint(34);
f4();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(36);
f4();