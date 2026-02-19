
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Aa$E(?=.)/vsy;
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    class C3 {

    }
FuzzerInjectionPoint(7);
    const v4 = C1.__proto__;
FuzzerInjectionPoint(8);
    v4();
FuzzerInjectionPoint(9);
    const v6 = v4.apply(v0, C3);
FuzzerInjectionPoint(10);
    v6 ?? v6;
FuzzerInjectionPoint(11);
    new ArrayBuffer();
FuzzerInjectionPoint(12);
    const v10 = [2,13,4,-6431,16,-1053085365,64,9007199254740991];
FuzzerInjectionPoint(13);
    let v11;
FuzzerInjectionPoint(14);
    try { v11 = v10(v6); } catch (e) {}
FuzzerInjectionPoint(15);
    return v11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();