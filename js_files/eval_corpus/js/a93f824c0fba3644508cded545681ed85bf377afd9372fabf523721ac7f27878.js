
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = new Uint8Array();
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4[16];
FuzzerInjectionPoint(5);
    const v8 = 5.0 <= 5.0;
FuzzerInjectionPoint(6);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
        return { [v8]: v8 };
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f9();
FuzzerInjectionPoint(10);
    a4[16] = a4;
FuzzerInjectionPoint(11);
    return f9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(15);
        this.e(v0);
FuzzerInjectionPoint(16);
        this.e(a17);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(18);
        f3(this);
FuzzerInjectionPoint(19);
    }

    e = f3;

}
FuzzerInjectionPoint(22);
new C15(v2);