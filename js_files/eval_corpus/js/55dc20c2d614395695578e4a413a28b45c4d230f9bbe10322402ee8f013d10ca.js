
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v18 = {

        o(a7, a8) {
FuzzerInjectionPoint(5);
            function f9() {
FuzzerInjectionPoint(6);
                for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(7);
                }
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            f9.prototype;
FuzzerInjectionPoint(10);
            f9();
FuzzerInjectionPoint(11);
            f9();
FuzzerInjectionPoint(12);
            f9();
FuzzerInjectionPoint(13);
            super.d;
FuzzerInjectionPoint(14);
            v1[Symbol];
FuzzerInjectionPoint(15);
        },

        __proto__: v1,

    };
FuzzerInjectionPoint(18);
    try { v18.o(a3, f2, f2, v18, a5); } catch (e) {}
FuzzerInjectionPoint(19);
    try { v18.o(); } catch (e) {}
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f2(Int32Array, v1, f2);
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(24);
f2();