
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #b = 60262n;

    static [2147483649n] = 0n;

    2076;

    [60262n];

}
FuzzerInjectionPoint(7);
new C3();
FuzzerInjectionPoint(8);
const v5 = new C3();
FuzzerInjectionPoint(9);
v5[60262] = v5;
FuzzerInjectionPoint(10);
new Uint16Array(2713);
FuzzerInjectionPoint(11);
new BigInt64Array(64);
FuzzerInjectionPoint(12);
Uint8ClampedArray.g = Uint8ClampedArray;
FuzzerInjectionPoint(13);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(14);
    const v16 = Array.apply;
FuzzerInjectionPoint(15);
    try { new v16(2713); } catch (e) {}
FuzzerInjectionPoint(16);
    function F18(a20, a21, a22) {
FuzzerInjectionPoint(17);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
        const v23 = this.__defineSetter__;
FuzzerInjectionPoint(19);
        try { new v23(2713, a22); } catch (e) {}
FuzzerInjectionPoint(20);
        a21 ?? a21;
FuzzerInjectionPoint(21);
        a22 ?? a22;
FuzzerInjectionPoint(22);
        this.c = 4294967295n;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v27 = new F18();
FuzzerInjectionPoint(25);
    v27.c;
FuzzerInjectionPoint(26);
    function F29() {
FuzzerInjectionPoint(27);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
        this.e = -11852;
FuzzerInjectionPoint(29);
        let v32 = 0;
FuzzerInjectionPoint(30);
        while (v32 < 2) {
FuzzerInjectionPoint(31);
            this[-11852];
FuzzerInjectionPoint(32);
            v32++;
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    const v37 = new F29();
FuzzerInjectionPoint(36);
    new F29();
FuzzerInjectionPoint(37);
    /Ka\Bb/udiy;
FuzzerInjectionPoint(38);
    const v47 = v37.__proto__;
FuzzerInjectionPoint(39);
    for (let i49 = 0;

        (() => {
FuzzerInjectionPoint(41);
            const v51 = i49 < 9;
FuzzerInjectionPoint(42);
            Object.defineProperty(C3, "f", { writable: true, configurable: true, value: i49 });
FuzzerInjectionPoint(43);
            try {
FuzzerInjectionPoint(44);
                new F29();
FuzzerInjectionPoint(45);
            } catch(e53) {
FuzzerInjectionPoint(46);
            }
FuzzerInjectionPoint(47);
            return v51;
FuzzerInjectionPoint(48);
        })();

        i49++) {
FuzzerInjectionPoint(50);
        try { v47(i49); } catch (e) {}
FuzzerInjectionPoint(51);
        const t50 = "toString";
FuzzerInjectionPoint(52);
        t50.length = i49;
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    new F18();
FuzzerInjectionPoint(55);
}