
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        function F5(a7, a8) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
            this.e = a3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v9 = new F5();
FuzzerInjectionPoint(8);
        const v10 = v9.e;
FuzzerInjectionPoint(9);
        try { new v10(); } catch (e) {}
FuzzerInjectionPoint(10);
        const v12 = v9.e;
FuzzerInjectionPoint(11);
        try { new v12(); } catch (e) {}
FuzzerInjectionPoint(12);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(13);
            return ("undefined").constructor.fromCharCode(Float64Array);
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f14(a3, a3, this);
FuzzerInjectionPoint(16);
        f14();
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C1(C1);