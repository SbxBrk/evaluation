
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    set b(a4) {
FuzzerInjectionPoint(3);
        for (const v5 in this) {
FuzzerInjectionPoint(4);
            var a = a4;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
function f13(a14) {
FuzzerInjectionPoint(9);
    class C15 {

    }
FuzzerInjectionPoint(11);
    const v16 = new C15();
FuzzerInjectionPoint(12);
    let v17 = 1073741823;
FuzzerInjectionPoint(13);
    v17--;
FuzzerInjectionPoint(14);
    const v19 = v17 ?? v16;
FuzzerInjectionPoint(15);
    v19 >>> v19;
FuzzerInjectionPoint(16);
    return a14;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f13(f13);
FuzzerInjectionPoint(19);
f13();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(21);
f13("tanh");