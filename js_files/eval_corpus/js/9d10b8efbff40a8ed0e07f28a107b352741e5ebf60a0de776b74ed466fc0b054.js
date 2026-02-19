
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [3.281311733786074,4.0,-1000000000000.0,-1000.0,-2.220446049250313e-16,-3.0,-806560.1345033227,-1.0,181724.78033095365];
FuzzerInjectionPoint(2);
class C2 {

    #e = 3853;

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
        try {
FuzzerInjectionPoint(6);
            v0.#e;
FuzzerInjectionPoint(7);
        } catch(e9) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        v0++;
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v11 = new C2(v0, v0, C2, 3853);
FuzzerInjectionPoint(13);
new C2(v11, v11, C2, C2);