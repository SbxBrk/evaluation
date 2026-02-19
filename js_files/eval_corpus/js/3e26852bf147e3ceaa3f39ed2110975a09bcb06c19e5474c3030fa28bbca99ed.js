
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ("pop").__proto__;
FuzzerInjectionPoint(3);
    v5[2699094064] = Uint16Array;
FuzzerInjectionPoint(4);
    v5.fontcolor();
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
        f1();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C7();
FuzzerInjectionPoint(14);
new C7();