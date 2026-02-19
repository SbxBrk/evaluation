
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
        const v4 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(7);
        try { v4.forEach(v1); } catch (e) {}
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();