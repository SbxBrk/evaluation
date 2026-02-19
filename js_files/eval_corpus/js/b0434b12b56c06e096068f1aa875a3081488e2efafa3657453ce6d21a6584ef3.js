
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a4[Symbol.toPrimitive] = Date;
FuzzerInjectionPoint(6);
    let v8 = -19990;
FuzzerInjectionPoint(7);
    ++v8;
FuzzerInjectionPoint(8);
    function f10(a11) {
FuzzerInjectionPoint(9);
        return v2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f10(v2);
FuzzerInjectionPoint(12);
    function f13() {
FuzzerInjectionPoint(13);
        return f13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    function f14() {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f14();
FuzzerInjectionPoint(18);
    return a4;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3(v2);
FuzzerInjectionPoint(21);
class C17 {

    constructor(a19, a20) {
FuzzerInjectionPoint(23);
        f3(this);
FuzzerInjectionPoint(24);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(25);
        f3(this);
FuzzerInjectionPoint(26);
    }

}
FuzzerInjectionPoint(28);
new C17();