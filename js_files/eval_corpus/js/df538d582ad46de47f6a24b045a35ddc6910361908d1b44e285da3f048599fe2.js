
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        const v9 = Math.constructor;
FuzzerInjectionPoint(4);
        constructor(1000000000.0, constructor, a2, a7);
FuzzerInjectionPoint(5);
        const v12 = v9.is(a7, 1000000000.0);
FuzzerInjectionPoint(6);
        v9.entries(Int16Array).toSpliced(v12);
FuzzerInjectionPoint(7);
        eval();
FuzzerInjectionPoint(8);
        return eval;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5(f5, 0.8915877036026254);
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v18 = f1();
FuzzerInjectionPoint(14);
const v19 = v18(f1);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(v18);
FuzzerInjectionPoint(16);
f1(v19);
FuzzerInjectionPoint(17);