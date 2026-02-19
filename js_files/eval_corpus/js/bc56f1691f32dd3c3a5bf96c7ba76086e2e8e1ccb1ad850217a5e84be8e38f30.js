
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
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(11);
            const t10 = ("undefined").constructor;
FuzzerInjectionPoint(12);
            const v17 = new t10(C0);
FuzzerInjectionPoint(13);
            v17.toUpperCase(a13);
FuzzerInjectionPoint(14);
            return C0;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f11(f11, f11(a3, v9, v9), a2);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v21 = new C0(C0);
FuzzerInjectionPoint(21);
const v22 = v21.constructor;
FuzzerInjectionPoint(22);
new v22(v21, v22);