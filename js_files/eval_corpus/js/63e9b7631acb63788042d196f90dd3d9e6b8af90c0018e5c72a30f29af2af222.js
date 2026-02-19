
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,NaN,1e-15,0.7821712064402617,-6.737587297378937e+307,1000000000000.0,-2.0];
FuzzerInjectionPoint(2);
const v3 = 4.0 >>> 4.0;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
with (Date) {
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        ("7").padEnd(a12, "7");
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
        const t0 = "7";
FuzzerInjectionPoint(11);
        t0(WeakMap);
FuzzerInjectionPoint(12);
        } catch (e) {}
FuzzerInjectionPoint(13);
        function f16(a17) {
FuzzerInjectionPoint(14);
            function f18(a19) {
FuzzerInjectionPoint(15);
                return f9;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            Symbol.b = Symbol;
FuzzerInjectionPoint(18);
            Symbol.unscopables.description;
FuzzerInjectionPoint(19);
            Symbol.for();
FuzzerInjectionPoint(20);
            const v24 = Symbol.toPrimitive;
FuzzerInjectionPoint(21);
            v24.description;
FuzzerInjectionPoint(22);
            Symbol.for(Symbol.for().description);
FuzzerInjectionPoint(23);
            Symbol[v24] = f18;
FuzzerInjectionPoint(24);
            const v29 = Symbol.toPrimitive;
FuzzerInjectionPoint(25);
            v29.description.blink(a12);
FuzzerInjectionPoint(26);
            const v34 = Symbol.for(Symbol.for().description);
FuzzerInjectionPoint(27);
            try { v34.n(); } catch (e) {}
FuzzerInjectionPoint(28);
            function F36(a38, a39) {
FuzzerInjectionPoint(29);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
                this.b = a38;
FuzzerInjectionPoint(31);
                this.a = a38;
FuzzerInjectionPoint(32);
                this.f = a12;
FuzzerInjectionPoint(33);
                this.b = f18;
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
            new F36(f9, v0);
FuzzerInjectionPoint(36);
            new F36(Symbol);
FuzzerInjectionPoint(37);
            Symbol[v29] = Symbol;
FuzzerInjectionPoint(38);
            const v42 = Symbol.toPrimitive;
FuzzerInjectionPoint(39);
            Symbol.for(Symbol.for(v42.description).description);
FuzzerInjectionPoint(40);
            Symbol[v42] = Symbol;
FuzzerInjectionPoint(41);
            const v48 = {

                [Symbol]() {
FuzzerInjectionPoint(43);
                },

            };
FuzzerInjectionPoint(45);
            return "7";
FuzzerInjectionPoint(46);
        }
FuzzerInjectionPoint(47);
        const v49 = f16();
FuzzerInjectionPoint(48);
        f16();
FuzzerInjectionPoint(49);
        const v51 = f16();
FuzzerInjectionPoint(50);
        try { v51(a12, v49, prototype); } catch (e) {}
FuzzerInjectionPoint(51);
        let v53;
FuzzerInjectionPoint(52);
        try { v53 = v51(); } catch (e) {}
FuzzerInjectionPoint(53);
        try { prototype(prototype, "7", a11, f4); } catch (e) {}
FuzzerInjectionPoint(54);
        f4[92] = a11;
FuzzerInjectionPoint(55);
        a12 = BigUint64Array;
FuzzerInjectionPoint(56);
        SharedArrayBuffer.prototype = SharedArrayBuffer;
FuzzerInjectionPoint(57);
        new SharedArrayBuffer();
FuzzerInjectionPoint(58);
        const v58 = DataView.bind(v3);
FuzzerInjectionPoint(59);
        try { v58(Date); } catch (e) {}
FuzzerInjectionPoint(60);
        try { DataView.getFloat64(prototype, v53); } catch (e) {}
FuzzerInjectionPoint(61);
        for (const v61 in 4.0) {
FuzzerInjectionPoint(62);
        }
FuzzerInjectionPoint(63);
        BigUint64Array[92] = BigUint64Array;
FuzzerInjectionPoint(64);
        new BigUint64Array();
FuzzerInjectionPoint(65);
        a10 | a10;
FuzzerInjectionPoint(66);
        a10 - a10;
FuzzerInjectionPoint(67);
        class C65 {

            #g;

            static #c;

        }
FuzzerInjectionPoint(71);
        return WeakMap;
FuzzerInjectionPoint(72);
    }
FuzzerInjectionPoint(73);
    f9();
FuzzerInjectionPoint(74);
    f9();
FuzzerInjectionPoint(75);
    %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(76);
    f9();
FuzzerInjectionPoint(77);
}