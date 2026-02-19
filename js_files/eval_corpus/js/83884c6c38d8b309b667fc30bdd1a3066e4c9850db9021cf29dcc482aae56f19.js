
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
const v2 = [v1];
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = a5 ?? a5;
FuzzerInjectionPoint(5);
    const v7 = a4[16];
FuzzerInjectionPoint(6);
    v7 ?? v7;
FuzzerInjectionPoint(7);
    const v10 = 5.0 <= 5.0;
FuzzerInjectionPoint(8);
    v10 || v10;
FuzzerInjectionPoint(9);
    let v12 = undefined;
FuzzerInjectionPoint(10);
    const v13 = { [v10]: v10 };
FuzzerInjectionPoint(11);
    v13.b = v13;
FuzzerInjectionPoint(12);
    v12 = v1;
FuzzerInjectionPoint(13);
    return v6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(17);
        this.e(v2);
FuzzerInjectionPoint(18);
        this.e(a16);
FuzzerInjectionPoint(19);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
        f3(this);
FuzzerInjectionPoint(21);
    }

    e = f3;

}
FuzzerInjectionPoint(24);
new C14(v1);