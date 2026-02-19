
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {
FuzzerInjectionPoint(3);
        super.b = 8n;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
[0.33041087807727376,-61.4317405636491,1000000.0,4.0,-8.152464587387202e+307];
FuzzerInjectionPoint(7);
class C4 {

}
FuzzerInjectionPoint(9);
C4[60262] = C4;
FuzzerInjectionPoint(10);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(11);
    const v6 = Array.apply;
FuzzerInjectionPoint(12);
    try { new v6(); } catch (e) {}
FuzzerInjectionPoint(13);
    function F8(a10, a11, a12) {
FuzzerInjectionPoint(14);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function F13() {
FuzzerInjectionPoint(17);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
        this.e = -11852;
FuzzerInjectionPoint(19);
        this[-11852];
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v17 = new F13();
FuzzerInjectionPoint(22);
    /Ka\Bb/udiy;
FuzzerInjectionPoint(23);
    for (let i21 = 0;

        (() => {
FuzzerInjectionPoint(25);
            const v23 = i21 < 9;
FuzzerInjectionPoint(26);
            Object.defineProperty(C4, "f", { writable: true, configurable: true, value: i21 });
FuzzerInjectionPoint(27);
            try {
FuzzerInjectionPoint(28);
                new F13();
FuzzerInjectionPoint(29);
            } catch(e25) {
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
            return v23;
FuzzerInjectionPoint(32);
        })();

        i21++) {
FuzzerInjectionPoint(34);
        try { v17(i21); } catch (e) {}
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
}