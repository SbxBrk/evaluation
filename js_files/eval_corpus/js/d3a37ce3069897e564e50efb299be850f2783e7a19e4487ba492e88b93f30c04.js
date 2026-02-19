
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    f2();
FuzzerInjectionPoint(5);
    f2();
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
    function f6() {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f7(a8) {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
Object.defineProperty(Int32Array, "toString", { enumerable: true, get: f1, set: f7 });
FuzzerInjectionPoint(15);
Int32Array[Int32Array] >>>= 3975;
FuzzerInjectionPoint(16);