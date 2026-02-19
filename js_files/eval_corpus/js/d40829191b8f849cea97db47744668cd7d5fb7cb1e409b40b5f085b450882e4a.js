
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array(Float64Array, Float64Array, Float64Array);
FuzzerInjectionPoint(2);
class C5 {

    constructor(a7, a8, a9) {
FuzzerInjectionPoint(4);
        function f10() {
FuzzerInjectionPoint(5);
            const v13 = new Uint32Array(Math.expm1(a7), a7);
FuzzerInjectionPoint(6);
            v13.entries().next();
FuzzerInjectionPoint(7);
            return f10;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v16 = f10();
FuzzerInjectionPoint(10);
        f10();
FuzzerInjectionPoint(11);
        const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
        function f19(a20, a21) {
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(14);
            v16();
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        v18.toString = f19;
FuzzerInjectionPoint(17);
        class C24 extends Set {

            [v18] = v18;

        }
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
const v25 = new C5();
FuzzerInjectionPoint(23);
const v26 = v25.constructor;
FuzzerInjectionPoint(24);
new v26(Float64Array);
FuzzerInjectionPoint(25);
const v28 = v25.constructor;
FuzzerInjectionPoint(26);
new v28(v26, C5, v28, Float64Array);