
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a2 <= a2;
FuzzerInjectionPoint(3);
    const v6 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(4);
    const v8 = new Proxy(v6, {});
FuzzerInjectionPoint(5);
    v8[2];
FuzzerInjectionPoint(6);
    a4--;
FuzzerInjectionPoint(7);
    const v14 = {

        [a2](a12, a13) {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();