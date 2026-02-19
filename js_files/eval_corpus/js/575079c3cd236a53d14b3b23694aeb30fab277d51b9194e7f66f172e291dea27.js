
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9007199254740992;
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
class C2 extends C1 {

}
FuzzerInjectionPoint(6);
class C3 extends C2 {

}
FuzzerInjectionPoint(8);
function f4() {
FuzzerInjectionPoint(9);
    const v6 = C3 && 4;
FuzzerInjectionPoint(10);
    ++C3;
FuzzerInjectionPoint(11);
    v0 = v6;
FuzzerInjectionPoint(12);
    return 4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(17);
f4();