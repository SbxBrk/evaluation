
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (Date) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f8(a9) {
FuzzerInjectionPoint(4);
            function f10(a11) {
FuzzerInjectionPoint(5);
                return a9;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            Symbol.unscopables.description;
FuzzerInjectionPoint(8);
            Symbol.for();
FuzzerInjectionPoint(9);
            const v16 = Symbol.toPrimitive;
FuzzerInjectionPoint(10);
            v16.description;
FuzzerInjectionPoint(11);
            Symbol.for();
FuzzerInjectionPoint(12);
            Symbol[v16] = f10;
FuzzerInjectionPoint(13);
            const v19 = Symbol.toPrimitive;
FuzzerInjectionPoint(14);
            v19.description;
FuzzerInjectionPoint(15);
            Symbol.for();
FuzzerInjectionPoint(16);
            const v22 = v19.description;
FuzzerInjectionPoint(17);
            v22.length = v22;
FuzzerInjectionPoint(18);
            const v23 = Symbol.for();
FuzzerInjectionPoint(19);
            v23.description;
FuzzerInjectionPoint(20);
            Symbol.for();
FuzzerInjectionPoint(21);
            v23.description;
FuzzerInjectionPoint(22);
            Symbol.for();
FuzzerInjectionPoint(23);
            Symbol[v19] = Symbol;
FuzzerInjectionPoint(24);
            const v28 = Symbol.toPrimitive;
FuzzerInjectionPoint(25);
            Symbol.for();
FuzzerInjectionPoint(26);
            Symbol[v28] = Symbol;
FuzzerInjectionPoint(27);
            const v31 = {

                [Symbol]() {
FuzzerInjectionPoint(29);
                },

            };
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        f8();
FuzzerInjectionPoint(33);
        f8(Date);
FuzzerInjectionPoint(34);
        f8();
FuzzerInjectionPoint(35);
        try { prototype(prototype); } catch (e) {}
FuzzerInjectionPoint(36);
        a7 = BigUint64Array;
FuzzerInjectionPoint(37);
        SharedArrayBuffer.prototype = SharedArrayBuffer;
FuzzerInjectionPoint(38);
        new SharedArrayBuffer();
FuzzerInjectionPoint(39);
        DataView.bind();
FuzzerInjectionPoint(40);
        try { DataView.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(41);
        for (const v41 in 4.0) {
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        BigUint64Array ?? BigUint64Array;
FuzzerInjectionPoint(44);
        new BigUint64Array();
FuzzerInjectionPoint(45);
        BigUint64Array.BYTES_PER_ELEMENT = BigUint64Array;
FuzzerInjectionPoint(46);
        a5 | a5;
FuzzerInjectionPoint(47);
        a5 - a5;
FuzzerInjectionPoint(48);
        class C46 {

            #g;

        }
FuzzerInjectionPoint(51);
        return BigUint64Array;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    const v47 = f4();
FuzzerInjectionPoint(54);
    const v48 = f4();
FuzzerInjectionPoint(55);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(56);
    f4(v47, v48, BigUint64Array);
FuzzerInjectionPoint(57);
}