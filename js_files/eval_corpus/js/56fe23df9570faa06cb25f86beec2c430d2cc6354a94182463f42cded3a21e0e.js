
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v17 = {

        o(a5, a6) {
FuzzerInjectionPoint(4);
            function f7() {
FuzzerInjectionPoint(5);
                for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
                }
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            const v9 = f7.prototype;
FuzzerInjectionPoint(9);
            v9.constructor();
FuzzerInjectionPoint(10);
            const t5 = v9.constructor;
FuzzerInjectionPoint(11);
            const v12 = new t5();
FuzzerInjectionPoint(12);
            v12.constructor();
FuzzerInjectionPoint(13);
            f7();
FuzzerInjectionPoint(14);
            f7();
FuzzerInjectionPoint(15);
            f7();
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v17.o();
FuzzerInjectionPoint(19);
    v17.o();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();