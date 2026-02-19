
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
try { (-7).findLast(); } catch (e) {}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    a5 ?? a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
/(?<a>)/vsi.flags;
FuzzerInjectionPoint(8);
const v11 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(9);
function f12(a13) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v11[Symbol] = f12;
FuzzerInjectionPoint(12);
/\x60+/muy;
FuzzerInjectionPoint(13);
class C15 {

}
FuzzerInjectionPoint(15);
function f16() {
FuzzerInjectionPoint(16);
    ++C15;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f16();
FuzzerInjectionPoint(19);
const v20 = f16();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(21);
("pop").toLowerCase();
FuzzerInjectionPoint(22);
const t20 = ("pop").__proto__;
FuzzerInjectionPoint(23);
t20.d = v20;
FuzzerInjectionPoint(24);
f16();
FuzzerInjectionPoint(25);
function f26(a27) {
FuzzerInjectionPoint(26);
    for (const v29 in "toTimeString") {
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    this.globalThis;
FuzzerInjectionPoint(29);
    this.console.profileEnd();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f26.length;
FuzzerInjectionPoint(32);
f26();