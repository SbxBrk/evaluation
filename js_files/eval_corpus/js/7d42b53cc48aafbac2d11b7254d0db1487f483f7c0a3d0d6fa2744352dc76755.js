
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        function f5(a6, a7) {
FuzzerInjectionPoint(4);
            let v8;
FuzzerInjectionPoint(5);
            try { v8 = a7.toString(); } catch (e) {}
FuzzerInjectionPoint(6);
            for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            const v11 = new ArrayBuffer(v8, C1);
FuzzerInjectionPoint(9);
            try { v11.slice(ArrayBuffer, 268435441n); } catch (e) {}
FuzzerInjectionPoint(10);
            const v14 = new DataView(v11);
FuzzerInjectionPoint(11);
            let v15;
FuzzerInjectionPoint(12);
            try { v15 = v14.setFloat64(a3, a7); } catch (e) {}
FuzzerInjectionPoint(13);
            try { v14.setFloat16(); } catch (e) {}
FuzzerInjectionPoint(14);
            return v15;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f5();
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C1();
FuzzerInjectionPoint(21);
new C1();
FuzzerInjectionPoint(22);
new C1();