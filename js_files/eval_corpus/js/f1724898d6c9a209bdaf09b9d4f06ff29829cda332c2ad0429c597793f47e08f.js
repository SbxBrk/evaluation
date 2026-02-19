
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 257 / 257;
FuzzerInjectionPoint(2);
const v3 = [v2,v2];
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    try { a5.map(); } catch (e) {}
FuzzerInjectionPoint(5);
    let v8 = -4294967295;
FuzzerInjectionPoint(6);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
        v8 += Uint8Array >>> v2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(13);
        this.e(v3);
FuzzerInjectionPoint(14);
        this.e(a12);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
        f4();
FuzzerInjectionPoint(17);
    }

    e = f4;

}
FuzzerInjectionPoint(20);
new C10(v3);