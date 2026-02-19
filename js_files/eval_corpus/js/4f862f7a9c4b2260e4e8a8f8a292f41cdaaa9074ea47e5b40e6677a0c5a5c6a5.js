
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(5);
            if (Set <= 3) {
FuzzerInjectionPoint(6);
                v8--;
FuzzerInjectionPoint(7);
            } else {
FuzzerInjectionPoint(8);
                f7 = a5;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            try {
FuzzerInjectionPoint(11);
                Uint8Array(v1);
FuzzerInjectionPoint(12);
            } catch(e12) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return f7;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f7(a5);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v14 = f4(Set, Uint8Array);
FuzzerInjectionPoint(20);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(22);
        const t21 = this.e;
FuzzerInjectionPoint(23);
        t21();
FuzzerInjectionPoint(24);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(25);
    }

    e = f4;

}
FuzzerInjectionPoint(28);
new C15(C15, v14);
FuzzerInjectionPoint(29);
new C15();