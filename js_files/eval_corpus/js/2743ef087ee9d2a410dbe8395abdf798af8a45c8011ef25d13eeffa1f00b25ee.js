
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
    const v6 = ++Uint8Array;
FuzzerInjectionPoint(6);
    v6 * v6;
FuzzerInjectionPoint(7);
    let v9 = 10;
FuzzerInjectionPoint(8);
    Math.pow(Uint8Array);
FuzzerInjectionPoint(9);
    const v11 = ++v9;
FuzzerInjectionPoint(10);
    v11 / v11;
FuzzerInjectionPoint(11);
    const v13 = a5[16];
FuzzerInjectionPoint(12);
    v13 ?? v13;
FuzzerInjectionPoint(13);
    return Uint8Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3(C1, C1);
FuzzerInjectionPoint(16);
const v16 = f3(C1, v2);
FuzzerInjectionPoint(17);
class C17 {

    constructor(a19, a20) {
FuzzerInjectionPoint(19);
        const t18 = this.e;
FuzzerInjectionPoint(20);
        t18(v16, this);
FuzzerInjectionPoint(21);
        f3(this, f3);
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(23);
    }

    e = f3;

}
FuzzerInjectionPoint(26);
new C17();
FuzzerInjectionPoint(27);
new C17();