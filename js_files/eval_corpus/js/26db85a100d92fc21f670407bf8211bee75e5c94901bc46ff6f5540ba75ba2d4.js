
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Uint32Array(3127);
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        return v6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    let v8 = undefined;
FuzzerInjectionPoint(7);
    v8 ?? v8;
FuzzerInjectionPoint(8);
    const v10 = f7();
FuzzerInjectionPoint(9);
    v10[1874];
FuzzerInjectionPoint(10);
    [v8,f7,...BigInt64Array] = v10;
FuzzerInjectionPoint(11);
    const v13 = new Int8Array(BigInt64Array);
FuzzerInjectionPoint(12);
    v13[487] = v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f1();
FuzzerInjectionPoint(15);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(17);
        this.e(this, f1, v14, BigInt64Array, a17);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
        f1(f1, a17);
FuzzerInjectionPoint(20);
    }

    e = f1;

}
FuzzerInjectionPoint(23);
new C15(C15, f1);