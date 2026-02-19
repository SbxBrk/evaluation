
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
        Object.defineProperty(Array, a2, { enumerable: true, get: Array });
FuzzerInjectionPoint(4);
        const v4 = WeakSet.prototype;
FuzzerInjectionPoint(5);
        v4?.constructor;
FuzzerInjectionPoint(6);
        function f6() {
FuzzerInjectionPoint(7);
            return v4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        class C7 {

        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f1();
FuzzerInjectionPoint(15);
const v9 = t13(f1);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v9);