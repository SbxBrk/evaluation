
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    let v6 = a4.length;
FuzzerInjectionPoint(4);
    v6--;
FuzzerInjectionPoint(5);
    const v10 = {

        set g(a9) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return Uint16Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3(-1000000.0);
FuzzerInjectionPoint(12);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(14);
        this.e(a14);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
        f3(this);
FuzzerInjectionPoint(17);
    }

    e = f3;

}
FuzzerInjectionPoint(20);
new C12(v2);