
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        const v5 = this.encodeURI();
FuzzerInjectionPoint(4);
        const t3 = 295;
FuzzerInjectionPoint(5);
        t3[v5] = f2;
FuzzerInjectionPoint(6);
        this.set = v5;
FuzzerInjectionPoint(7);
        this.set;
FuzzerInjectionPoint(8);
        return f1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f2();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);