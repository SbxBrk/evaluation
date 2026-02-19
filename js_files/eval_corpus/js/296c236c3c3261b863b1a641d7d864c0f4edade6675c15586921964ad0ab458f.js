
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
        const v3 = WeakSet.prototype;
FuzzerInjectionPoint(4);
        v3?.constructor;
FuzzerInjectionPoint(5);
        function f5() {
FuzzerInjectionPoint(6);
            return v3;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        [WeakSet,WeakSet,WeakSet,WeakSet,WeakSet];
FuzzerInjectionPoint(9);
        function f7(a8, a9) {
FuzzerInjectionPoint(10);
            return { g: a8 };
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        class C11 {

            constructor(a13, a14) {
FuzzerInjectionPoint(14);
                this.e(a1);
FuzzerInjectionPoint(15);
            }

            e = f7;

        }
FuzzerInjectionPoint(18);
        new C11();
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return f0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const t21 = f0(f0);
FuzzerInjectionPoint(23);
t21();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();