
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float32Array(9);
FuzzerInjectionPoint(2);
const v4 = -14;
FuzzerInjectionPoint(3);
new Int16Array(14);
FuzzerInjectionPoint(4);
new Uint8ClampedArray(3);
FuzzerInjectionPoint(5);
try { v4.toString(); } catch (e) {}
FuzzerInjectionPoint(6);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(8);
        try { this.constructor(a17, C15); } catch (e) {}
FuzzerInjectionPoint(9);
        try { new a18(14, 9); } catch (e) {}
FuzzerInjectionPoint(10);
        try {
FuzzerInjectionPoint(11);
            super.asIntN();
FuzzerInjectionPoint(12);
        } catch(e22) {
FuzzerInjectionPoint(13);
            const v23 = e22?.propertyIsEnumerable;
FuzzerInjectionPoint(14);
            try { new v23(e22); } catch (e) {}
FuzzerInjectionPoint(15);
            function f25(a26) {
FuzzerInjectionPoint(16);
                [true,true];
FuzzerInjectionPoint(17);
                return Uint8ClampedArray;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            Symbol.species;
FuzzerInjectionPoint(20);
            Object.defineProperty(e22, Symbol.toPrimitive, { configurable: true, value: f25 });
FuzzerInjectionPoint(21);
            e22.name = a17;
FuzzerInjectionPoint(22);
            e22.stack;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C15(C15, 9);