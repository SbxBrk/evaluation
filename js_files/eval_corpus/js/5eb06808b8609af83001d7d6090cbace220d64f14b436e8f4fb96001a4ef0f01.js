
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #p(a3) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
C1.constructor;
FuzzerInjectionPoint(6);
[-54639,1073741823,3,-65536];
FuzzerInjectionPoint(7);
function f9() {
FuzzerInjectionPoint(8);
    const v12 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(9);
    let v13 = v12[0];
FuzzerInjectionPoint(10);
    v13++;
FuzzerInjectionPoint(11);
    v12[0] = v13;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f9();
FuzzerInjectionPoint(14);
f9();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(16);
f9();