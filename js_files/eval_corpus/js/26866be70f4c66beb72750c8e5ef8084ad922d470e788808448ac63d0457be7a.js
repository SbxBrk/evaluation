
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

    constructor(a3) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
            const v12 = [34,13];
FuzzerInjectionPoint(6);
            const v14 = Reflect.apply(String.fromCodePoint, String, v12);
FuzzerInjectionPoint(7);
            const v16 = WeakMap.constructor;
FuzzerInjectionPoint(8);
            let v17;
FuzzerInjectionPoint(9);
            try { v17 = v16(v14); } catch (e) {}
FuzzerInjectionPoint(10);
            return v17;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        class C18 extends f4 {

        }
FuzzerInjectionPoint(14);
        new C18();
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C1();