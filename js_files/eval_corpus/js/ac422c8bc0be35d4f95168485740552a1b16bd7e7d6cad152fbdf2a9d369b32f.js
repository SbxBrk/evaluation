
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,NaN,1e-15,0.7821712064402617,-6.737587297378937e+307,1000000000000.0,-2.0];
FuzzerInjectionPoint(2);
const v3 = 4.0 >>> 4.0;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    return f4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
with (Date) {
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        let v14;
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
        const t0 = "7";
FuzzerInjectionPoint(11);
        v14 = t0(WeakMap);
FuzzerInjectionPoint(12);
        } catch (e) {}
FuzzerInjectionPoint(13);
        function f15(a16) {
FuzzerInjectionPoint(14);
            function f17(a18) {
FuzzerInjectionPoint(15);
                return a18;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            Symbol.unscopables.description;
FuzzerInjectionPoint(18);
            Symbol.for();
FuzzerInjectionPoint(19);
            const v23 = Symbol.toPrimitive;
FuzzerInjectionPoint(20);
            v23.description;
FuzzerInjectionPoint(21);
            Symbol.for();
FuzzerInjectionPoint(22);
            Symbol[v23] = f17;
FuzzerInjectionPoint(23);
            const v26 = Symbol.toPrimitive;
FuzzerInjectionPoint(24);
            v26.description;
FuzzerInjectionPoint(25);
            const v30 = Symbol.for(Symbol.for().description);
FuzzerInjectionPoint(26);
            try { v30.n(); } catch (e) {}
FuzzerInjectionPoint(27);
            function F32(a34, a35) {
FuzzerInjectionPoint(28);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
                this.a = a34;
FuzzerInjectionPoint(30);
                this.f = a12;
FuzzerInjectionPoint(31);
                this.b = f17;
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            new F32(f9, v0);
FuzzerInjectionPoint(34);
            new F32(Symbol);
FuzzerInjectionPoint(35);
            Symbol[v26] = Symbol;
FuzzerInjectionPoint(36);
            const v38 = Symbol.toPrimitive;
FuzzerInjectionPoint(37);
            v38.description;
FuzzerInjectionPoint(38);
            Symbol.for();
FuzzerInjectionPoint(39);
            Symbol[v38] = Symbol;
FuzzerInjectionPoint(40);
            const v42 = {

                [Symbol]() {
FuzzerInjectionPoint(42);
                },

            };
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
        const v43 = f15();
FuzzerInjectionPoint(46);
        f15();
FuzzerInjectionPoint(47);
        const v45 = f15();
FuzzerInjectionPoint(48);
        let v46;
FuzzerInjectionPoint(49);
        try { v46 = v45(a12, v43, prototype, f15); } catch (e) {}
FuzzerInjectionPoint(50);
        try { v45(); } catch (e) {}
FuzzerInjectionPoint(51);
        try { prototype(prototype, "7", a11, f4); } catch (e) {}
FuzzerInjectionPoint(52);
        f4[92] = a11;
FuzzerInjectionPoint(53);
        a12 = BigUint64Array;
FuzzerInjectionPoint(54);
        SharedArrayBuffer.prototype = SharedArrayBuffer;
FuzzerInjectionPoint(55);
        new SharedArrayBuffer(v46);
FuzzerInjectionPoint(56);
        const v52 = DataView.bind(v3);
FuzzerInjectionPoint(57);
        try { DataView.getFloat64(v14, f15, 4.0, v52); } catch (e) {}
FuzzerInjectionPoint(58);
        for (const v54 in 4.0) {
FuzzerInjectionPoint(59);
        }
FuzzerInjectionPoint(60);
        BigUint64Array[92] = BigUint64Array;
FuzzerInjectionPoint(61);
        BigUint64Array ?? BigUint64Array;
FuzzerInjectionPoint(62);
        new BigUint64Array();
FuzzerInjectionPoint(63);
        BigUint64Array.BYTES_PER_ELEMENT = BigUint64Array;
FuzzerInjectionPoint(64);
        a10 | a10;
FuzzerInjectionPoint(65);
        const v58 = a10 - a10;
FuzzerInjectionPoint(66);
        class C59 {

            #g;

            static #c;

        }
FuzzerInjectionPoint(70);
        return v58;
FuzzerInjectionPoint(71);
    }
FuzzerInjectionPoint(72);
    f9();
FuzzerInjectionPoint(73);
    const v61 = f9();
FuzzerInjectionPoint(74);
    %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(75);
    f9(f4, WeakMap, v61);
FuzzerInjectionPoint(76);
}