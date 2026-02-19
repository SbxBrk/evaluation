
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = -11852;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v8 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(8);
/9a+b/mudy;
FuzzerInjectionPoint(9);
/Ka\Bb/udiy;
FuzzerInjectionPoint(10);
const v17 = v3.__proto__;
FuzzerInjectionPoint(11);
for (let i19 = 0; i19 < 9; i19++) {
FuzzerInjectionPoint(12);
    v8.multiline;
FuzzerInjectionPoint(13);
    try { v17(i19); } catch (e) {}
FuzzerInjectionPoint(14);
    const t13 = "toString";
FuzzerInjectionPoint(15);
    t13.length = i19;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);