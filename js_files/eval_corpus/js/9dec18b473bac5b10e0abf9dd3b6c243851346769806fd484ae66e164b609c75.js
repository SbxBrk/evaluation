
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Date {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = [11,-46062,11,8402];
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        const v7 = v5[v6];
FuzzerInjectionPoint(7);
        const v8 = [];
FuzzerInjectionPoint(8);
        class C9 {

            static #a = v8;

        }
FuzzerInjectionPoint(11);
        const v10 = new C9();
FuzzerInjectionPoint(12);
        function f11(a12) {
FuzzerInjectionPoint(13);
            (1.5000139018793133e+307).toExponential(Date);
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        v10[Symbol.toPrimitive] = f11;
FuzzerInjectionPoint(16);
        const v17 = new C9();
FuzzerInjectionPoint(17);
        const v23 = {

            [C9]: v10,

            b: v17,

            [v10](a19, a20, a21) {
FuzzerInjectionPoint(21);
                super[this];
FuzzerInjectionPoint(22);
            },

        };
FuzzerInjectionPoint(24);
        v7 != v7;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    function f25() {
FuzzerInjectionPoint(27);
        return f25;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f4();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(32);
f4();