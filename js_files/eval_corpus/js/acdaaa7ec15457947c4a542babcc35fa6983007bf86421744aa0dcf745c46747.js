
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8,-128,-65536,0,4294967296];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
class C2 extends C1 {

    constructor(a4, a5) {
FuzzerInjectionPoint(6);
        return v0;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
function f6(a7, a8) {
FuzzerInjectionPoint(10);
    const v10 = ({ e: C2 }).e;
FuzzerInjectionPoint(11);
    new v10(a8, v10, v10);
FuzzerInjectionPoint(12);
    return a7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f6(C2, f6);
FuzzerInjectionPoint(15);
f6(C1, v12);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
f6(f6, v12);