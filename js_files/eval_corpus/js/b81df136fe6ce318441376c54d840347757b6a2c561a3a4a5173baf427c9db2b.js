
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    try { a3.isPrototypeOf(a3); } catch (e) {}
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v8 = new Map();
FuzzerInjectionPoint(8);
    v8.values();
FuzzerInjectionPoint(9);
    const v10 = [v8];
FuzzerInjectionPoint(10);
    const v11 = [v10,f6,Map,v10];
FuzzerInjectionPoint(11);
    [f6,Map,[v11,v11]];
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2(C1);
FuzzerInjectionPoint(14);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(16);
        f2(this);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C15();
FuzzerInjectionPoint(21);
new C15();