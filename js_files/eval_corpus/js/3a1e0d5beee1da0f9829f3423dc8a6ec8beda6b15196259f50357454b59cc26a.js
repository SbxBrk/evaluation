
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
                return a11;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            const v13 = Symbol.unscopables;
FuzzerInjectionPoint(8);
            v13.description;
FuzzerInjectionPoint(9);
            Symbol.for(a5);
FuzzerInjectionPoint(10);
            const v16 = Symbol.toPrimitive;
FuzzerInjectionPoint(11);
            v16.description;
FuzzerInjectionPoint(12);
            Symbol[v16] = f10;
FuzzerInjectionPoint(13);
            Symbol.description;
FuzzerInjectionPoint(14);
            Symbol.for().description;
FuzzerInjectionPoint(15);
            Symbol.toPrimitive;
FuzzerInjectionPoint(16);
            Symbol();
FuzzerInjectionPoint(17);
            %PrepareFunctionForOptimization(Symbol);
FuzzerInjectionPoint(18);
            Symbol(a5);
FuzzerInjectionPoint(19);
            %OptimizeMaglevOnNextCall(Symbol);
FuzzerInjectionPoint(20);
            Symbol.for();
FuzzerInjectionPoint(21);
            const v26 = {

                [Symbol]() {
FuzzerInjectionPoint(23);
                },

            };
FuzzerInjectionPoint(25);
            return v13;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f8();
FuzzerInjectionPoint(28);
        f8();
FuzzerInjectionPoint(29);
        const v29 = f8(f4);
FuzzerInjectionPoint(30);
        f8();
FuzzerInjectionPoint(31);
        try { prototype(); } catch (e) {}
FuzzerInjectionPoint(32);
        SharedArrayBuffer.prototype = SharedArrayBuffer;
FuzzerInjectionPoint(33);
        new SharedArrayBuffer();
FuzzerInjectionPoint(34);
        DataView.bind();
FuzzerInjectionPoint(35);
        try { DataView.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(36);
        for (const v37 in 4.0) {
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        BigUint64Array[92] = BigUint64Array;
FuzzerInjectionPoint(39);
        BigUint64Array ?? BigUint64Array;
FuzzerInjectionPoint(40);
        new BigUint64Array();
FuzzerInjectionPoint(41);
        BigUint64Array.BYTES_PER_ELEMENT = BigUint64Array;
FuzzerInjectionPoint(42);
        a5 | a5;
FuzzerInjectionPoint(43);
        a5 - a5;
FuzzerInjectionPoint(44);
        class C42 {

        }
FuzzerInjectionPoint(46);
        return v29;
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    f4();
FuzzerInjectionPoint(49);
    f4();
FuzzerInjectionPoint(50);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(51);
    f4();
FuzzerInjectionPoint(52);
}