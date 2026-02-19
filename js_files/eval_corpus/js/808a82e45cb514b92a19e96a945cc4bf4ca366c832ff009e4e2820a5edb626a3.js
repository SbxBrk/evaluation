
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array();
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    let v7;
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
    const t0 = "n";
FuzzerInjectionPoint(6);
    v7 = t0();
FuzzerInjectionPoint(7);
    } catch (e) {}
FuzzerInjectionPoint(8);
    v2[3] = v7;
FuzzerInjectionPoint(9);
    (381).__proto__;
FuzzerInjectionPoint(10);
    return 381;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f3(f3, 381);
FuzzerInjectionPoint(13);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(15);
        f3(a13, v9);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C10();
FuzzerInjectionPoint(20);
new C10();