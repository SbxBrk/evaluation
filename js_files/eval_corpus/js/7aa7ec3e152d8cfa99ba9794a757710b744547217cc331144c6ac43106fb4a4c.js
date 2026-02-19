
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Set;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Set, -12224, { enumerable: true, get: f1 });
FuzzerInjectionPoint(5);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        class C13 extends Set {

        }
FuzzerInjectionPoint(10);
        return "-12224" in C13;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f9();
FuzzerInjectionPoint(13);
    f9();
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(15);
    f9("-12224", "-12224", a5);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F2();