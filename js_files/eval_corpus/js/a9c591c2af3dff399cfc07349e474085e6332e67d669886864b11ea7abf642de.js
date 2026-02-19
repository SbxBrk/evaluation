
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v6 = Symbol.toPrimitive;
FuzzerInjectionPoint(5);
    a3[v6] = Date;
FuzzerInjectionPoint(6);
    function f7(a8) {
FuzzerInjectionPoint(7);
        return a8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7();
FuzzerInjectionPoint(10);
    function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(11);
        return C1;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f10();
FuzzerInjectionPoint(14);
    function f16() {
FuzzerInjectionPoint(15);
        return f16;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f17() {
FuzzerInjectionPoint(18);
        return v6;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return f17();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f2(C1);
FuzzerInjectionPoint(23);
class C20 {

    constructor(a22, a23) {
FuzzerInjectionPoint(25);
        f2(this);
FuzzerInjectionPoint(26);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(27);
        f2(this);
FuzzerInjectionPoint(28);
    }

}
FuzzerInjectionPoint(30);
new C20();