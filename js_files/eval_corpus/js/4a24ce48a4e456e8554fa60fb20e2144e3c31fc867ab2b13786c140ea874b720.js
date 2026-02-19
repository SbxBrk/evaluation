
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = 5 ?? 5;
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    const v6 = [536870912,4];
FuzzerInjectionPoint(4);
    const v7 = v6.unshift();
FuzzerInjectionPoint(5);
    const v8 = v6[1];
FuzzerInjectionPoint(6);
    function F9() {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    F9.name;
FuzzerInjectionPoint(10);
    const v12 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(11);
    const v13 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(12);
    function f14() {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v15 = Array(v7);
FuzzerInjectionPoint(15);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(16);
        v16 >>> v16;
FuzzerInjectionPoint(17);
        const v18 = v15[v16];
FuzzerInjectionPoint(18);
        v18 ?? v18;
FuzzerInjectionPoint(19);
        const v20 = v18 != v18;
FuzzerInjectionPoint(20);
        const v21 = v20 || v20;
FuzzerInjectionPoint(21);
        v21 || v21;
FuzzerInjectionPoint(22);
        Array[8] = Array;
FuzzerInjectionPoint(23);
        const v23 = %WasmStruct();
FuzzerInjectionPoint(24);
        try { v23(v20, v8, v3, Array); } catch (e) {}
FuzzerInjectionPoint(25);
        const v26 = ArrayBuffer?.toString;
FuzzerInjectionPoint(26);
        try { new v26(); } catch (e) {}
FuzzerInjectionPoint(27);
        let v28 = 261110536;
FuzzerInjectionPoint(28);
        v28++;
FuzzerInjectionPoint(29);
        const v30 = { maxByteLength: v28 };
FuzzerInjectionPoint(30);
        v20 || v20;
FuzzerInjectionPoint(31);
        try { new v8(...Array, -820951.1312244651, v7, WeakSet, v20); } catch (e) {}
FuzzerInjectionPoint(32);
        const v35 = Symbol.iterator;
FuzzerInjectionPoint(33);
        const v37 = {

            [v35]() {
FuzzerInjectionPoint(35);
            },

        };
FuzzerInjectionPoint(37);
        class C38 {

        }
FuzzerInjectionPoint(39);
        const v39 = C38?.constructor;
FuzzerInjectionPoint(40);
        let v40;
FuzzerInjectionPoint(41);
        try { v40 = v39(-2147483647n); } catch (e) {}
FuzzerInjectionPoint(42);
        ~v40.length;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    function f43() {
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    f43();
FuzzerInjectionPoint(47);
    function f45(a46) {
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    Object.defineProperty(v13, "g", { configurable: true, get: f14, set: f45 });
FuzzerInjectionPoint(50);
    v12.toSpliced();
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f5.prototype.constructor();
FuzzerInjectionPoint(53);
f5();
FuzzerInjectionPoint(54);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(55);
f5();