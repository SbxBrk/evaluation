
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return Infinity * ([4,-61572,9,1957989437,1073741824,128,-2])[406179702];
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = f0(f0, f0);
FuzzerInjectionPoint(5);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(7);
        this.e(C9, C9, a12);
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
    }

    e = f0;

}
FuzzerInjectionPoint(12);
new C9(C9, v8);
FuzzerInjectionPoint(13);
new C9();