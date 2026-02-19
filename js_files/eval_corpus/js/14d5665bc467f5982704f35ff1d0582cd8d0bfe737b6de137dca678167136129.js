
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    const v7 = [536870912,4];
FuzzerInjectionPoint(6);
    const v8 = v7.unshift();
FuzzerInjectionPoint(7);
    const v9 = v7[1];
FuzzerInjectionPoint(8);
    function F10() {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    F10.name;
FuzzerInjectionPoint(12);
    const v13 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(13);
    const v14 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(14);
    function f15() {
FuzzerInjectionPoint(15);
        return Array;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v16 = Array(v8);
FuzzerInjectionPoint(18);
    const v18 = ~105;
FuzzerInjectionPoint(19);
    ("undefined").constructor.fromCharCode(v18);
FuzzerInjectionPoint(20);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(21);
        v22 >>> v22;
FuzzerInjectionPoint(22);
        const v24 = v16[v22];
FuzzerInjectionPoint(23);
        v24 ?? v24;
FuzzerInjectionPoint(24);
        const v26 = v24 != v24;
FuzzerInjectionPoint(25);
        const v27 = v26 || v26;
FuzzerInjectionPoint(26);
        v27 || v27;
FuzzerInjectionPoint(27);
        Array[8] = Array;
FuzzerInjectionPoint(28);
        const v29 = %WasmStruct();
FuzzerInjectionPoint(29);
        try { v29(v26, v9, 5, Array); } catch (e) {}
FuzzerInjectionPoint(30);
        ArrayBuffer.toString = f0;
FuzzerInjectionPoint(31);
        const v32 = ArrayBuffer?.toString;
FuzzerInjectionPoint(32);
        try { new v32(105, ArrayBuffer, v32); } catch (e) {}
FuzzerInjectionPoint(33);
        let v34 = 261110536;
FuzzerInjectionPoint(34);
        v34++;
FuzzerInjectionPoint(35);
        const v36 = { maxByteLength: v34 };
FuzzerInjectionPoint(36);
        v26 || v26;
FuzzerInjectionPoint(37);
        try { new v9(...Array, -820951.1312244651, v8, WeakSet, v26); } catch (e) {}
FuzzerInjectionPoint(38);
        const v41 = Symbol.iterator;
FuzzerInjectionPoint(39);
        const v43 = {

            [v41]() {
FuzzerInjectionPoint(41);
            },

        };
FuzzerInjectionPoint(43);
        class C44 {

        }
FuzzerInjectionPoint(45);
        const v45 = C44?.constructor;
FuzzerInjectionPoint(46);
        try { v45(-2147483647n); } catch (e) {}
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    function f47(a48) {
FuzzerInjectionPoint(49);
        return a48;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    Object.defineProperty(v14, "g", { configurable: true, get: f15, set: f47 });
FuzzerInjectionPoint(52);
    v13.toSpliced();
FuzzerInjectionPoint(53);
    return 5;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f6.prototype.constructor();
FuzzerInjectionPoint(56);
f6();
FuzzerInjectionPoint(57);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(58);
f6();