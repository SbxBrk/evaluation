
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return 4.0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
with (Date) {
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        try { a8.setUTCSeconds(Int8Array); } catch (e) {}
FuzzerInjectionPoint(7);
        try { a9(); } catch (e) {}
FuzzerInjectionPoint(8);
        try { ("7").fontsize(prototype); } catch (e) {}
FuzzerInjectionPoint(9);
        function f15(a16) {
FuzzerInjectionPoint(10);
            function f17(a18) {
FuzzerInjectionPoint(11);
                return a16;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            new f17(a16);
FuzzerInjectionPoint(14);
            Object.defineProperty(Symbol, Symbol.toPrimitive, { writable: true, enumerable: true, value: f7 });
FuzzerInjectionPoint(15);
            Symbol.isConcatSpreadable;
FuzzerInjectionPoint(16);
            Symbol[Symbol.toPrimitive] = f17;
FuzzerInjectionPoint(17);
            const v24 = Symbol.toPrimitive;
FuzzerInjectionPoint(18);
            Symbol.for(v24.description);
FuzzerInjectionPoint(19);
            Symbol[v24] = Symbol;
FuzzerInjectionPoint(20);
            const v27 = Symbol.toPrimitive;
FuzzerInjectionPoint(21);
            v27.description;
FuzzerInjectionPoint(22);
            Symbol.for();
FuzzerInjectionPoint(23);
            Symbol.name;
FuzzerInjectionPoint(24);
            v27.description[2];
FuzzerInjectionPoint(25);
            Symbol.for();
FuzzerInjectionPoint(26);
            Symbol[v27] = Symbol;
FuzzerInjectionPoint(27);
            const v35 = {

                [Symbol]() {
FuzzerInjectionPoint(29);
                },

            };
FuzzerInjectionPoint(31);
            v35.b = a8;
FuzzerInjectionPoint(32);
            v35.h = v35;
FuzzerInjectionPoint(33);
            return v35;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        f15();
FuzzerInjectionPoint(36);
        f15();
FuzzerInjectionPoint(37);
        const v38 = f15();
FuzzerInjectionPoint(38);
        v38.b = v38;
FuzzerInjectionPoint(39);
        try { prototype(prototype, "7", a9, f2); } catch (e) {}
FuzzerInjectionPoint(40);
        f2[92] = a9;
FuzzerInjectionPoint(41);
        a10 = BigUint64Array;
FuzzerInjectionPoint(42);
        const v41 = new SharedArrayBuffer();
FuzzerInjectionPoint(43);
        new DataView(v41);
FuzzerInjectionPoint(44);
        for (const v44 in 4.0) {
FuzzerInjectionPoint(45);
        }
FuzzerInjectionPoint(46);
        a9 ?? BigUint64Array;
FuzzerInjectionPoint(47);
        BigUint64Array ?? BigUint64Array;
FuzzerInjectionPoint(48);
        BigUint64Array ?? BigUint64Array;
FuzzerInjectionPoint(49);
        BigUint64Array ?? BigUint64Array;
FuzzerInjectionPoint(50);
        BigUint64Array ?? BigUint64Array;
FuzzerInjectionPoint(51);
        a8 & a8;
FuzzerInjectionPoint(52);
        class C51 {

            #g;

            static #c;

            #h;

        }
FuzzerInjectionPoint(57);
        return v38;
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    let v52;
FuzzerInjectionPoint(60);
    try { v52 = f7(prototype); } catch (e) {}
FuzzerInjectionPoint(61);
    f7(v52, Int8Array, 4.0);
FuzzerInjectionPoint(62);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(63);
    f7();
FuzzerInjectionPoint(64);
}