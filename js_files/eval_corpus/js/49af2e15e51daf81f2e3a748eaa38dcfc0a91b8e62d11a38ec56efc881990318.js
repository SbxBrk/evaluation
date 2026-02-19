
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor() {
FuzzerInjectionPoint(3);
        class C2 {

        }
FuzzerInjectionPoint(5);
        function f3() {
FuzzerInjectionPoint(6);
            ("p").charCodeAt(C2);
FuzzerInjectionPoint(7);
            return f3;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f3();
FuzzerInjectionPoint(10);
        const v7 = f3();
FuzzerInjectionPoint(11);
        const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
        function f10(a11, a12) {
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(14);
            v7();
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        v9.toString = f10;
FuzzerInjectionPoint(17);
        class C14 extends Set {

            [v9] = v9;

        }
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C0();
FuzzerInjectionPoint(23);
new C0();