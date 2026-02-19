
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = 1073741824;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
class C4 extends F0 {

    static [F0];

}
FuzzerInjectionPoint(9);
C4[F0] = F0;
FuzzerInjectionPoint(10);
v3.__proto__ = F0;
FuzzerInjectionPoint(11);
for (const v6 in F0) {
FuzzerInjectionPoint(12);
    let {...v7} = F0;
FuzzerInjectionPoint(13);
    [,F0] = v3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C10 {

}
FuzzerInjectionPoint(17);
function f11() {
FuzzerInjectionPoint(18);
    const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(19);
    let v13 = {};
FuzzerInjectionPoint(20);
    function f15(a16, a17) {
FuzzerInjectionPoint(21);
        const v18 = { ...v12 };
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    v12[127] %= Math;
FuzzerInjectionPoint(24);
    [v13,v13,C10] = v12;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f11();
FuzzerInjectionPoint(27);
f11();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(29);
f11();