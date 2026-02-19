
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        const v7 = ~a3;
FuzzerInjectionPoint(4);
        return v7 - v7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2(Date);
FuzzerInjectionPoint(7);
    const v10 = f2();
FuzzerInjectionPoint(8);
    const v11 = [Date,Date];
FuzzerInjectionPoint(9);
    const v12 = { __proto__: v11 };
FuzzerInjectionPoint(10);
    const v13 = v12.entries(f1, v12, v10, v12, f2);
FuzzerInjectionPoint(11);
    return v13.next(f1, v10, Date, v13, Date);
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
FuzzerInjectionPoint(17);