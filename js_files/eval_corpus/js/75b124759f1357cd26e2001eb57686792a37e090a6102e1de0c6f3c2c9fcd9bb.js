
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C5 {

    }
FuzzerInjectionPoint(4);
    const v8 = Math.log10(Math);
FuzzerInjectionPoint(5);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
        a12 % a12;
FuzzerInjectionPoint(7);
        try { a10(Int8Array, Int8Array, Number); } catch (e) {}
FuzzerInjectionPoint(8);
        return a2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f9(f9, C5, v8);
FuzzerInjectionPoint(11);
    return f9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();