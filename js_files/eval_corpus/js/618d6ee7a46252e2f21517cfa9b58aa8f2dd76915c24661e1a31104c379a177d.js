
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static [2147483649n] = 0n;

    static #o(a5) {
FuzzerInjectionPoint(4);
        for (let v6 = 0; v6 < 10; v6++) {
FuzzerInjectionPoint(5);
            this["p" + v6] = v6;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return this;
FuzzerInjectionPoint(8);
    }

    2076;

    [60262n];

}
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
const v11 = new C3();
FuzzerInjectionPoint(15);
v11[60262] = v11;
FuzzerInjectionPoint(16);
2713 / 2713;
FuzzerInjectionPoint(17);
const v15 = new Uint16Array(2713);
FuzzerInjectionPoint(18);
new BigInt64Array(64);
FuzzerInjectionPoint(19);
const v21 = new Uint8ClampedArray(1000);
FuzzerInjectionPoint(20);
v21.g = v21;
FuzzerInjectionPoint(21);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(22);
    const v24 = Array?.apply;
FuzzerInjectionPoint(23);
    try { new v24(2713, v15); } catch (e) {}
FuzzerInjectionPoint(24);
    function F26(a28, a29, a30) {
FuzzerInjectionPoint(25);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
        const v31 = this?.__defineSetter__;
FuzzerInjectionPoint(27);
        try { new v31(2713, a30); } catch (e) {}
FuzzerInjectionPoint(28);
        a29 ?? a29;
FuzzerInjectionPoint(29);
        a30 ?? a30;
FuzzerInjectionPoint(30);
        this.c = Array;
FuzzerInjectionPoint(31);
        this.c = 4294967295n;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v35 = new F26();
FuzzerInjectionPoint(34);
    v35.c;
FuzzerInjectionPoint(35);
    function F37() {
FuzzerInjectionPoint(36);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
        this.e = -11852;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    const v40 = new F37();
FuzzerInjectionPoint(40);
    new F37();
FuzzerInjectionPoint(41);
    const v42 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(42);
    v40.__proto__;
FuzzerInjectionPoint(43);
    v42.multiline;
FuzzerInjectionPoint(44);
    new F26();
FuzzerInjectionPoint(45);
}