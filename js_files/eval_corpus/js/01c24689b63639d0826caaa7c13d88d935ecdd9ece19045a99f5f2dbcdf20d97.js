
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
                return a5;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            Symbol[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(8);
            Symbol.unscopables.description;
FuzzerInjectionPoint(9);
            Symbol.for(a9);
FuzzerInjectionPoint(10);
            const v17 = Symbol.toPrimitive;
FuzzerInjectionPoint(11);
            v17.description;
FuzzerInjectionPoint(12);
            Symbol[v17] = f10;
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
            %OptimizeMaglevOnNextCall(Symbol);
FuzzerInjectionPoint(19);
            Symbol.for();
FuzzerInjectionPoint(20);
            const v26 = {

                [Symbol]() {
FuzzerInjectionPoint(22);
                },

            };
FuzzerInjectionPoint(24);
            return BigUint64Array;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        f8(f8());
FuzzerInjectionPoint(27);
        const v29 = f8();
FuzzerInjectionPoint(28);
        f8(v29);
FuzzerInjectionPoint(29);
        let v31;
FuzzerInjectionPoint(30);
        try { v31 = prototype(); } catch (e) {}
FuzzerInjectionPoint(31);
        SharedArrayBuffer.prototype = SharedArrayBuffer;
FuzzerInjectionPoint(32);
        new SharedArrayBuffer();
FuzzerInjectionPoint(33);
        const v35 = DataView.bind(BigUint64Array, 4.0, DataView, f8, 4.0);
FuzzerInjectionPoint(34);
        try { DataView.getFloat64(f4, v35, v29, v31, v35); } catch (e) {}
FuzzerInjectionPoint(35);
        for (const v37 in 4.0) {
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
        BigUint64Array[92] = BigUint64Array;
FuzzerInjectionPoint(38);
        BigUint64Array ?? BigUint64Array;
FuzzerInjectionPoint(39);
        new BigUint64Array();
FuzzerInjectionPoint(40);
        BigUint64Array.BYTES_PER_ELEMENT = BigUint64Array;
FuzzerInjectionPoint(41);
        a5 | a5;
FuzzerInjectionPoint(42);
        a5 - a5;
FuzzerInjectionPoint(43);
        class C42 {

        }
FuzzerInjectionPoint(45);
        return f4;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    f4();
FuzzerInjectionPoint(48);
    f4();
FuzzerInjectionPoint(49);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(50);
    f4();
FuzzerInjectionPoint(51);
}