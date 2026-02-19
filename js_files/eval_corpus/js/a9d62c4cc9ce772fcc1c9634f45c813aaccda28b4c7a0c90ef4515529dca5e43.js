
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000.0,-3.0,0.26128580639175425];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
        try { Uint8ClampedArray.apply(Uint8ClampedArray, arguments); } catch (e) {}
FuzzerInjectionPoint(7);
        return f2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5(C1, v0);
FuzzerInjectionPoint(10);
    return v0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(f2, f2);
FuzzerInjectionPoint(13);
const v11 = f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v11, C1);