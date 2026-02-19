
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 25; v5++) {
FuzzerInjectionPoint(3);
        ("p").substr(a4);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(8);
        f2();
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
        f2();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C8();
FuzzerInjectionPoint(14);
new C8();