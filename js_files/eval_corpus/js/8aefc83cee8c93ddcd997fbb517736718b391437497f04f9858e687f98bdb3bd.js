
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = {

        [Set](a6, a7) {
FuzzerInjectionPoint(4);
        },

        f: a3,

    };
FuzzerInjectionPoint(7);
    class C9 {

    }
FuzzerInjectionPoint(9);
    const v10 = new C9();
FuzzerInjectionPoint(10);
    C9.__proto__;
FuzzerInjectionPoint(11);
    v10.constructor;
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(f1(Set, Set, Set), Set, Set);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();