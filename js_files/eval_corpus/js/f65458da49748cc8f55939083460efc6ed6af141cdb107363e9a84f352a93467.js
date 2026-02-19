
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    /0foo(?<!bar)baz\p{gc=Nd}a{12z}/dsgiy.hasOwnProperty("-4294967296");
FuzzerInjectionPoint(5);
    const v5 = /a[bc]d/mudsgiy;
FuzzerInjectionPoint(6);
    /Dxyz?z\1\2(a(?:\1(b\1\2))\2)\1/mudgiy;
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C1.toString = f2;
FuzzerInjectionPoint(10);
function f7(a8, a9) {
FuzzerInjectionPoint(11);
    const v11 = ({ __proto__: C1 }).toString();
FuzzerInjectionPoint(12);
    return v11 & v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f7("-4294967296", C1);
FuzzerInjectionPoint(15);
f7(C1, f2);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(17);
f7("-4294967296", f2);