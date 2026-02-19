
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = new C1();
FuzzerInjectionPoint(5);
v3.toDateString();
FuzzerInjectionPoint(6);
const v5 = v2.__proto__;
FuzzerInjectionPoint(7);
try { v5.setUTCMonth(v5); } catch (e) {}
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    const v9 = new Int16Array();
FuzzerInjectionPoint(10);
    v9.byteOffset = 5;
FuzzerInjectionPoint(11);
    /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy.compile(-4.0);
FuzzerInjectionPoint(12);
    return Date;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(17);
f8();