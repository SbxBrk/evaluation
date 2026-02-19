
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = -2;
FuzzerInjectionPoint(4);
    this.a = -2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
[194.51384385818892];
FuzzerInjectionPoint(7);
[];
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);
new F0();
FuzzerInjectionPoint(11);
function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    this.g = a15;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
try { F10(); } catch (e) {}
FuzzerInjectionPoint(16);
const v17 = [-2147483649,255,14,8,-1,-7,5,-1073741824,1073741824,-35083];
FuzzerInjectionPoint(17);
function f18() {
FuzzerInjectionPoint(18);
    [4,-61572,9,1957989437,1073741824,128,-2] / v17;
FuzzerInjectionPoint(19);
    const v21 = delete v17[10];
FuzzerInjectionPoint(20);
    f18 - F10;
FuzzerInjectionPoint(21);
    v21 / 268435440;
FuzzerInjectionPoint(22);
    Math.acos();
FuzzerInjectionPoint(23);
    Math.asin();
FuzzerInjectionPoint(24);
    Math.log1p();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f18();
FuzzerInjectionPoint(27);
f18();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(29);
f18();
FuzzerInjectionPoint(30);