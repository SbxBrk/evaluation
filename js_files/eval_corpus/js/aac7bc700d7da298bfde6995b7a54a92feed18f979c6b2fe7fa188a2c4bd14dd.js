
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    const v3 = {};
FuzzerInjectionPoint(5);
    v3.c = v3;
FuzzerInjectionPoint(6);
    v3.c = v3;
FuzzerInjectionPoint(7);
    v3.h = v3;
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
/ZJ\p{Nd}/msy;
FuzzerInjectionPoint(15);
const v10 = /PXg\1\2(a(?:\1(b\1\2))\2)\1kA(\1a)+/mudsgi;
FuzzerInjectionPoint(16);
v10[Symbol] = Date;
FuzzerInjectionPoint(17);
const v12 = /Xcxyz??X2[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mdvgiy;
FuzzerInjectionPoint(18);
v10[v10] = v12;
FuzzerInjectionPoint(19);
v12[4229974755] = f0;
FuzzerInjectionPoint(20);
v12[4229974755] = v10;
FuzzerInjectionPoint(21);
v12.__proto__ = v10;
FuzzerInjectionPoint(22);
f0.prototype;
FuzzerInjectionPoint(23);
("minor")[1];
FuzzerInjectionPoint(24);
gc({ execution: "async" });
FuzzerInjectionPoint(25);
const v20 = /Z0a\n/vsgy;
FuzzerInjectionPoint(26);
const v22 = [-0.0,-Infinity,5.377634526418063e+306,0.4782435023139635,880.5722073162635,-4.22248392918389e+307,-1.7976931348623157e+308,0.7606982219979778,-341747.1964036012];
FuzzerInjectionPoint(27);
function f23() {
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f23.arguments;
FuzzerInjectionPoint(30);
f23();
FuzzerInjectionPoint(31);
f23(v20, v10);
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(33);
f23.link = 10n;
FuzzerInjectionPoint(34);
try { f23.link(v22); } catch (e) {}
FuzzerInjectionPoint(35);