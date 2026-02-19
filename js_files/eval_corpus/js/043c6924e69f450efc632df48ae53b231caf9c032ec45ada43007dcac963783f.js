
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
new F3("execution");
FuzzerInjectionPoint(6);
new F3("70021641");
FuzzerInjectionPoint(7);
for (const v10 of "execution") {
FuzzerInjectionPoint(8);
    const v14 = { execution: 2.2250738585072014e-308, type: "minor" };
FuzzerInjectionPoint(9);
    gc("async");
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f17() {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C19 {

    static {
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
(1.0).hasOwnProperty(C19);
FuzzerInjectionPoint(18);
const v22 = [33761,268435440,10,-4096,155754991,127,9007199254740992,9012,-9223372036854775807];
FuzzerInjectionPoint(19);
let v23 = 0;
FuzzerInjectionPoint(20);
while (v23 < 3) {
FuzzerInjectionPoint(21);
    const t20 = "70021641";
FuzzerInjectionPoint(22);
    t20[v22] = -2;
FuzzerInjectionPoint(23);
    v23++;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
function F27(a29, a30) {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
}