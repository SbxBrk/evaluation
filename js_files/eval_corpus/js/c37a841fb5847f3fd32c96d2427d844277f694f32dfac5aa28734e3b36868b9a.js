
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
class C3 {

}
FuzzerInjectionPoint(8);
function f4() {
FuzzerInjectionPoint(9);
    /0foo(?<!bar)baz\p{gc=Nd}a{12z}/dsgiy;
FuzzerInjectionPoint(10);
    const v6 = /a[bc]d/mudsgiy;
FuzzerInjectionPoint(11);
    /Dxyz?z\1\2(a(?:\1(b\1\2))\2)\1/mudgiy;
FuzzerInjectionPoint(12);
    return v6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
C3.toString = f4;
FuzzerInjectionPoint(15);
function f8(a9, a10) {
FuzzerInjectionPoint(16);
    const v12 = ({ __proto__: C3 }).toString();
FuzzerInjectionPoint(17);
    v12 & v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f8();
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(22);
f8();