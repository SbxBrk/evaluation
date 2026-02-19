
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = 3.0 ?? a4;
FuzzerInjectionPoint(6);
    for (let i9 = 0, i10 = 10; v6 < i10; i10--) {
FuzzerInjectionPoint(7);
        Reflect.construct(f1, [Reflect,Reflect]);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function F20(a22, a23, a24, a25) {
FuzzerInjectionPoint(10);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
        this.g = v6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    class C26 {

    }
FuzzerInjectionPoint(15);
    return a5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2(f1, f1, f1);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2(3.0, f1, 3.0);