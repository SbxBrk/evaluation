
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    let v6 = ("-8").charAt();
FuzzerInjectionPoint(5);
    ++v6;
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C8 extends C0 {

    constructor(a10, a11, a12) {
FuzzerInjectionPoint(10);
        super();
FuzzerInjectionPoint(11);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(12);
            f2();
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C8();