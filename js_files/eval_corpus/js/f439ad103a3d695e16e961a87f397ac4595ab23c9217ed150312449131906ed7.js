
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 9;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = new ArrayBuffer(a4);
FuzzerInjectionPoint(4);
    const v8 = new DataView(v6);
FuzzerInjectionPoint(5);
    let v9;
FuzzerInjectionPoint(6);
    try { v9 = v8.getBigInt64(); } catch (e) {}
FuzzerInjectionPoint(7);
    v1 = Math;
FuzzerInjectionPoint(8);
    v9 ?? v9;
FuzzerInjectionPoint(9);
    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
        f2(f2, C11);
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C11();
FuzzerInjectionPoint(18);
new C11();