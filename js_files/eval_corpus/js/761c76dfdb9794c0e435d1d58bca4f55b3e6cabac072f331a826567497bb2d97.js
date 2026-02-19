
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    Math.pow(-9007199254740991, f0);
FuzzerInjectionPoint(3);
    class C7 {

    }
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        return Math;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f9(a10) {
FuzzerInjectionPoint(9);
        new f8(Int8Array, a10, C7, a10, C7, ...arguments);
FuzzerInjectionPoint(10);
        return f9;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f9();
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(14);
    return -9007199254740991;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();