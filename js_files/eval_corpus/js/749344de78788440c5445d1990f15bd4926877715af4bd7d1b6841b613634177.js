
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    return C0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C0[Symbol.asyncIterator] = f1;
FuzzerInjectionPoint(7);
const v5 = Symbol.asyncIterator;
FuzzerInjectionPoint(8);
class C8 {

    constructor(a10, a11, a12) {
FuzzerInjectionPoint(10);
        function f13() {
FuzzerInjectionPoint(11);
            C0[Symbol.asyncIterator] = Uint8ClampedArray;
FuzzerInjectionPoint(12);
            for (const v15 in v5) {
FuzzerInjectionPoint(13);
                Uint16Array(3907);
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return f13;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        const v19 = f13();
FuzzerInjectionPoint(18);
        f13();
FuzzerInjectionPoint(19);
        const v21 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
        function f22(a23, a24) {
FuzzerInjectionPoint(21);
            %OptimizeFunctionOnNextCall(v19);
FuzzerInjectionPoint(22);
            v19();
FuzzerInjectionPoint(23);
            return a12;
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        v21.toString = f22;
FuzzerInjectionPoint(26);
        class C26 extends Set {

            [v21] = v21;

        }
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
new C8();