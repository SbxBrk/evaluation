
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F3();
FuzzerInjectionPoint(6);
("execution").b;
FuzzerInjectionPoint(7);
F3.b;
FuzzerInjectionPoint(8);
1.0 - 1.0;
FuzzerInjectionPoint(9);
const v12 = new Uint8Array(Uint8Array);
FuzzerInjectionPoint(10);
try { v12.findIndex(); } catch (e) {}
FuzzerInjectionPoint(11);
for (const v14 of "execution") {
FuzzerInjectionPoint(12);
    gc("async");
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v21 = [33761,268435440,10,-4096,155754991,127,9007199254740992,9012,-9223372036854775807];
FuzzerInjectionPoint(15);
let v22 = 0;
FuzzerInjectionPoint(16);
v22 < 3;
FuzzerInjectionPoint(17);
const t15 = "70021641";
FuzzerInjectionPoint(18);
t15[v21] = -2;
FuzzerInjectionPoint(19);
v22++;
FuzzerInjectionPoint(20);
class C26 {

}