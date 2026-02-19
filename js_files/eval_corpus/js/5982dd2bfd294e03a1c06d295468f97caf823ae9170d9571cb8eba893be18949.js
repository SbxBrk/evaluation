
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [65235,10];
FuzzerInjectionPoint(2);
class C3 extends Uint8ClampedArray {

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        function f7() {
FuzzerInjectionPoint(6);
            for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(7);
                if (!v8) {
FuzzerInjectionPoint(8);
                    var d = f7;
FuzzerInjectionPoint(9);
                } else {
FuzzerInjectionPoint(10);
                    v0 = 1687918766;
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            return f7;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(16);
        f7();
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C3();
FuzzerInjectionPoint(20);
new C3();