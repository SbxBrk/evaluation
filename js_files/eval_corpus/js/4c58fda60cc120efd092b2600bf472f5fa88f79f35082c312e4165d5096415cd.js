
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C3 {

    constructor(a5, a6, a7) {
FuzzerInjectionPoint(5);
        function f8() {
FuzzerInjectionPoint(6);
            C0[Symbol.asyncIterator] = Uint8ClampedArray;
FuzzerInjectionPoint(7);
            return f8;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v11 = f8();
FuzzerInjectionPoint(10);
        f8();
FuzzerInjectionPoint(11);
        const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
        function f14(a15, a16) {
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(14);
            v11();
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        v13.toString = f14;
FuzzerInjectionPoint(17);
        class C18 extends Set {

            [v13] = v13;

        }
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C3(Uint8ClampedArray, Set, Uint8ClampedArray);