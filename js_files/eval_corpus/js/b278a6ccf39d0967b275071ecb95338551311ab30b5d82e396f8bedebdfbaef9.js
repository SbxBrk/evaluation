
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        const v7 = [55201,6];
FuzzerInjectionPoint(5);
        function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            this.a = a10;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v14 = new F8(C1, a5, a5, a3);
FuzzerInjectionPoint(10);
        const v15 = v14.constructor;
FuzzerInjectionPoint(11);
        const v17 = ([v7,F8,v7,v14])[3];
FuzzerInjectionPoint(12);
        function f18() {
FuzzerInjectionPoint(13);
            return v7;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        function f19() {
FuzzerInjectionPoint(16);
            for (const v20 in v17) {
FuzzerInjectionPoint(17);
                f18.hasOwnProperty(v20);
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            return f19;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        const v22 = f19();
FuzzerInjectionPoint(22);
        f19();
FuzzerInjectionPoint(23);
        const v24 = /(\b)/dvi;
FuzzerInjectionPoint(24);
        function f25(a26, a27) {
FuzzerInjectionPoint(25);
            %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(26);
            f19();
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        v24.toString = f25;
FuzzerInjectionPoint(29);
        class C29 extends v15 {

            [v24] = v24;

        }
FuzzerInjectionPoint(32);
    }

}
FuzzerInjectionPoint(34);
new C1();