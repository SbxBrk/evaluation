
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        function F4(a6, a7) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
            this.e = a2;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v8 = new F4();
FuzzerInjectionPoint(8);
        const v9 = v8.e;
FuzzerInjectionPoint(9);
        try { new v9(); } catch (e) {}
FuzzerInjectionPoint(10);
        const v11 = v8.e;
FuzzerInjectionPoint(11);
        try { new v11(); } catch (e) {}
FuzzerInjectionPoint(12);
        function f13(a14, a15, a16) {
FuzzerInjectionPoint(13);
            const v18 = ("undefined").constructor;
FuzzerInjectionPoint(14);
            let v19;
FuzzerInjectionPoint(15);
            try { v19 = v18.fromCodePoint(v11); } catch (e) {}
FuzzerInjectionPoint(16);
            return v19;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f13();
FuzzerInjectionPoint(19);
        f13();
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
new C0(C0);