
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-12,1073741823,2147483648,6,2147483649,1,10000,48256,536870912,-2147483649];
FuzzerInjectionPoint(2);
[-2147483647,-9007199254740992,65537,-12,4294967297,-14];
FuzzerInjectionPoint(3);
const v4 = 128 >>> 128;
FuzzerInjectionPoint(4);
v4 * v4;
FuzzerInjectionPoint(5);
const v7 = new Int8Array(128);
FuzzerInjectionPoint(6);
const t5 = v7?.constructor;
FuzzerInjectionPoint(7);
new t5();
FuzzerInjectionPoint(8);
new BigInt64Array(255);
FuzzerInjectionPoint(9);
class C14 {

    static {
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
try { C14.call(); } catch (e) {}
FuzzerInjectionPoint(14);
([0.33041087807727376,-61.4317405636491,1000000.0,4.0,-8.152464587387202e+307])[3];
FuzzerInjectionPoint(15);
class C19 {

}
FuzzerInjectionPoint(17);
C19.apply;
FuzzerInjectionPoint(18);
const v21 = C19?.constructor;
FuzzerInjectionPoint(19);
try { new v21(); } catch (e) {}
FuzzerInjectionPoint(20);
C19[60262] = C19;
FuzzerInjectionPoint(21);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(22);
    Array.fromAsync(Array);
FuzzerInjectionPoint(23);
    Array.apply;
FuzzerInjectionPoint(24);
    function F26() {
FuzzerInjectionPoint(25);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
        -11852 ?? -11852;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    const v30 = new F26();
FuzzerInjectionPoint(29);
    /Ka\Bb/udiy;
FuzzerInjectionPoint(30);
    for (let i34 = (() => {
FuzzerInjectionPoint(31);
            0 + 0;
FuzzerInjectionPoint(32);
            return 0;
FuzzerInjectionPoint(33);
        })();

        (() => {
FuzzerInjectionPoint(35);
            let v35 = 9;
FuzzerInjectionPoint(36);
            v35--;
FuzzerInjectionPoint(37);
            const v37 = i34 < v35;
FuzzerInjectionPoint(38);
            v37 || v37;
FuzzerInjectionPoint(39);
            try {
FuzzerInjectionPoint(40);
            } catch(e39) {
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            return v37;
FuzzerInjectionPoint(43);
        })();

        i34++) {
FuzzerInjectionPoint(45);
        try { v30(); } catch (e) {}
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
}