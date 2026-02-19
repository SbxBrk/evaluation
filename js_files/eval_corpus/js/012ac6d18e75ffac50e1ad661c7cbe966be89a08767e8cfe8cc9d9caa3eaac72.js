
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 1;
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v5 = Date.parse();
FuzzerInjectionPoint(4);
    const v6 = v5 >>> v5;
FuzzerInjectionPoint(5);
    const v7 = Date(v1);
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        return f8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    let v12;
FuzzerInjectionPoint(10);
    try { v12 = v7(); } catch (e) {}
FuzzerInjectionPoint(11);
    let v13 = v12 ?? v6;
FuzzerInjectionPoint(12);
    v13--;
FuzzerInjectionPoint(13);
    class C16 {

    }
FuzzerInjectionPoint(15);
    Object.defineProperty(C16, "constructor", { writable: true, configurable: true, value: Date });
FuzzerInjectionPoint(16);
    const v17 = C16.constructor;
FuzzerInjectionPoint(17);
    const v18 = v17();
FuzzerInjectionPoint(18);
    const v19 = C16.toString();
FuzzerInjectionPoint(19);
    const v20 = v19.search(v19, Date, v5);
FuzzerInjectionPoint(20);
    const v21 = C16.constructor;
FuzzerInjectionPoint(21);
    const v22 = v21.name;
FuzzerInjectionPoint(22);
    const v23 = v22.valueOf(f4, Symbol, Date, Uint8Array);
FuzzerInjectionPoint(23);
    const v24 = v23.blink(v7, v6);
FuzzerInjectionPoint(24);
    const v25 = v21();
FuzzerInjectionPoint(25);
    const t24 = v25.constructor;
FuzzerInjectionPoint(26);
    t24(v20);
FuzzerInjectionPoint(27);
    const t25 = v25.constructor;
FuzzerInjectionPoint(28);
    const v29 = new t25();
FuzzerInjectionPoint(29);
    v29.indexOf(v6);
FuzzerInjectionPoint(30);
    const v31 = v29.constructor;
FuzzerInjectionPoint(31);
    const v32 = [v19];
FuzzerInjectionPoint(32);
    Symbol.length = Symbol;
FuzzerInjectionPoint(33);
    Reflect.apply(Symbol, v5, v32);
FuzzerInjectionPoint(34);
    v1 = v13;
FuzzerInjectionPoint(35);
    v31(v13);
FuzzerInjectionPoint(36);
    try { v13.trim(); } catch (e) {}
FuzzerInjectionPoint(37);
    new C16(C16, C16, v24);
FuzzerInjectionPoint(38);
    try { C16(Date, v7); } catch (e) {}
FuzzerInjectionPoint(39);
    const v38 = [Date,Date];
FuzzerInjectionPoint(40);
    try { v38.some(v18); } catch (e) {}
FuzzerInjectionPoint(41);
    Uint8Array.toString(Uint8Array, C16, v17);
FuzzerInjectionPoint(42);
    const v42 = v38.concat(v22)[1];
FuzzerInjectionPoint(43);
    v42(v42, C16, v23);
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f4();
FuzzerInjectionPoint(46);
f4();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(48);
f4();