
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
with (Date) {
FuzzerInjectionPoint(6);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
        function f10(a11) {
FuzzerInjectionPoint(8);
            function f12(a13) {
FuzzerInjectionPoint(9);
                return f1;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            Symbol.description;
FuzzerInjectionPoint(12);
            Symbol.for();
FuzzerInjectionPoint(13);
            const v17 = Symbol.toPrimitive;
FuzzerInjectionPoint(14);
            v17.description;
FuzzerInjectionPoint(15);
            Symbol.for();
FuzzerInjectionPoint(16);
            Symbol[v17] = f12;
FuzzerInjectionPoint(17);
            const v20 = Symbol.toPrimitive;
FuzzerInjectionPoint(18);
            v20.description;
FuzzerInjectionPoint(19);
            Symbol.for();
FuzzerInjectionPoint(20);
            const v23 = v20.description;
FuzzerInjectionPoint(21);
            v23.length = v23;
FuzzerInjectionPoint(22);
            const v24 = Symbol.for();
FuzzerInjectionPoint(23);
            v24.description;
FuzzerInjectionPoint(24);
            Symbol.for();
FuzzerInjectionPoint(25);
            v24.description;
FuzzerInjectionPoint(26);
            Symbol.for();
FuzzerInjectionPoint(27);
            Symbol[v20] = Symbol;
FuzzerInjectionPoint(28);
            const v29 = Symbol.toPrimitive;
FuzzerInjectionPoint(29);
            Symbol.for(v23);
FuzzerInjectionPoint(30);
            Symbol[v29] = Symbol;
FuzzerInjectionPoint(31);
            const v32 = {

                [Symbol]() {
FuzzerInjectionPoint(33);
                },

            };
FuzzerInjectionPoint(35);
            v32.f = v32;
FuzzerInjectionPoint(36);
            v32.b = v32;
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        f10(f1);
FuzzerInjectionPoint(39);
        const v34 = f10(f10);
FuzzerInjectionPoint(40);
        const v35 = f10();
FuzzerInjectionPoint(41);
        try { v35(); } catch (e) {}
FuzzerInjectionPoint(42);
        try { v35(); } catch (e) {}
FuzzerInjectionPoint(43);
        let v38;
FuzzerInjectionPoint(44);
        try { v38 = prototype(prototype); } catch (e) {}
FuzzerInjectionPoint(45);
        f1[92] = a8;
FuzzerInjectionPoint(46);
        a9 = BigUint64Array;
FuzzerInjectionPoint(47);
        SharedArrayBuffer.b = SharedArrayBuffer;
FuzzerInjectionPoint(48);
        SharedArrayBuffer.growable;
FuzzerInjectionPoint(49);
        DataView.bind();
FuzzerInjectionPoint(50);
        try { DataView.getFloat64(f1, f6, v38, v34); } catch (e) {}
FuzzerInjectionPoint(51);
        BigUint64Array[92] = BigUint64Array;
FuzzerInjectionPoint(52);
        BigUint64Array[92] = BigUint64Array;
FuzzerInjectionPoint(53);
        new BigUint64Array();
FuzzerInjectionPoint(54);
        BigUint64Array.BYTES_PER_ELEMENT = BigUint64Array;
FuzzerInjectionPoint(55);
        a7 | a7;
FuzzerInjectionPoint(56);
        a7 - a7;
FuzzerInjectionPoint(57);
        class C47 {

            static #c;

        }
FuzzerInjectionPoint(60);
        return prototype;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    f6(f1, f6(v0), prototype);
FuzzerInjectionPoint(63);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(64);
    f6();
FuzzerInjectionPoint(65);
}