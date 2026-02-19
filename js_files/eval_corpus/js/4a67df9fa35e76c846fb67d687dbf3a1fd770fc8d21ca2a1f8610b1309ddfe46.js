
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f0 {

    static [f0] = -570404197n;

}
FuzzerInjectionPoint(7);
C2.h = C2;
FuzzerInjectionPoint(8);
const v4 = ({}).constructor;
FuzzerInjectionPoint(9);
for (const v7 in v4.freeze(v4.values(C2))) {
FuzzerInjectionPoint(10);
}