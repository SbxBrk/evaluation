
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 4.0 >>> 4.0;
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
with (Date) {
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
        const t0 = "7";
FuzzerInjectionPoint(8);
        t0(WeakMap);
FuzzerInjectionPoint(9);
        } catch (e) {}
FuzzerInjectionPoint(10);
        function f14(a15) {
FuzzerInjectionPoint(11);
            function f16(a17) {
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            Symbol.unscopables.description;
FuzzerInjectionPoint(14);
            Symbol.for();
FuzzerInjectionPoint(15);
            const v22 = Symbol.toPrimitive;
FuzzerInjectionPoint(16);
            v22.description;
FuzzerInjectionPoint(17);
            Symbol.for();
FuzzerInjectionPoint(18);
            Symbol[v22] = f16;
FuzzerInjectionPoint(19);
            const v25 = Symbol.toPrimitive;
FuzzerInjectionPoint(20);
            v25.description;
FuzzerInjectionPoint(21);
            Symbol.for().description;
FuzzerInjectionPoint(22);
            Symbol.for();
FuzzerInjectionPoint(23);
            Symbol[v25] = Symbol;
FuzzerInjectionPoint(24);
            const v30 = Symbol.toPrimitive;
FuzzerInjectionPoint(25);
            v30.description;
FuzzerInjectionPoint(26);
            Symbol.for();
FuzzerInjectionPoint(27);
            Symbol[v30] = Symbol;
FuzzerInjectionPoint(28);
            const v34 = {

                [Symbol]() {
FuzzerInjectionPoint(30);
                },

            };
FuzzerInjectionPoint(32);
            v34.b = v34;
FuzzerInjectionPoint(33);
            v34.d = v34;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        const v35 = f14();
FuzzerInjectionPoint(36);
        try { v35(); } catch (e) {}
FuzzerInjectionPoint(37);
        f14();
FuzzerInjectionPoint(38);
        const v38 = f14();
FuzzerInjectionPoint(39);
        try { v38(); } catch (e) {}
FuzzerInjectionPoint(40);
        try { v38(); } catch (e) {}
FuzzerInjectionPoint(41);
        try { prototype(prototype, "7", a10, f3); } catch (e) {}
FuzzerInjectionPoint(42);
        f3[92] = a10;
FuzzerInjectionPoint(43);
        a11 = BigUint64Array;
FuzzerInjectionPoint(44);
        SharedArrayBuffer.prototype = SharedArrayBuffer;
FuzzerInjectionPoint(45);
        new SharedArrayBuffer();
FuzzerInjectionPoint(46);
        DataView.bind(v2);
FuzzerInjectionPoint(47);
        try { DataView.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(48);
        for (const v47 in 4.0) {
FuzzerInjectionPoint(49);
        }
FuzzerInjectionPoint(50);
        BigUint64Array[92] = BigUint64Array;
FuzzerInjectionPoint(51);
        BigUint64Array ?? BigUint64Array;
FuzzerInjectionPoint(52);
        new BigUint64Array();
FuzzerInjectionPoint(53);
        BigUint64Array.BYTES_PER_ELEMENT = BigUint64Array;
FuzzerInjectionPoint(54);
        a9 | a9;
FuzzerInjectionPoint(55);
        a9 - a9;
FuzzerInjectionPoint(56);
        class C52 {

            #g;

            static #c;

            #h;

        }
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    f8();
FuzzerInjectionPoint(63);
    f8();
FuzzerInjectionPoint(64);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(65);
    f8();
FuzzerInjectionPoint(66);
}