
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #valueOf(a5, a6) {
FuzzerInjectionPoint(3);
        let v7;
FuzzerInjectionPoint(4);
        try { v7 = a5(this, a6); } catch (e) {}
FuzzerInjectionPoint(5);
        function F9(a11) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            const v12 = (35647n)?.constructor;
FuzzerInjectionPoint(8);
            try { new v12(); } catch (e) {}
FuzzerInjectionPoint(9);
            a11 >= a11;
FuzzerInjectionPoint(10);
            this.e = 35647n;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v15 = new F9();
FuzzerInjectionPoint(13);
        const v16 = { ...v15 };
FuzzerInjectionPoint(14);
        super.g = a5;
FuzzerInjectionPoint(15);
        const v20 = {

            o(a18, a19) {
FuzzerInjectionPoint(17);
                let [] = a18;
FuzzerInjectionPoint(18);
                return a19;
FuzzerInjectionPoint(19);
            },

        };
FuzzerInjectionPoint(21);
        v20.o();
FuzzerInjectionPoint(22);
        try {
FuzzerInjectionPoint(23);
            ("1496154083").#valueOf(a6, v7, 38894003, v7);
FuzzerInjectionPoint(24);
        } catch(e23) {
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        return v7;
FuzzerInjectionPoint(27);
    }

    268435440 = 7053;

    static c = 7053;

}
FuzzerInjectionPoint(31);
const v24 = new C3();
FuzzerInjectionPoint(32);
new C3();
FuzzerInjectionPoint(33);
new C3();
FuzzerInjectionPoint(34);
new Int16Array(257);
FuzzerInjectionPoint(35);
new BigUint64Array(16);
FuzzerInjectionPoint(36);
new Uint8Array(71);
FuzzerInjectionPoint(37);
new BigInt64Array(638781084);
FuzzerInjectionPoint(38);
const v42 = {

    type: "1496154083",

    c: 7053,

    b: 638781084,

    f: 638781084,

    type: "d",

};
FuzzerInjectionPoint(45);
v42.flavor = v24;
FuzzerInjectionPoint(46);
gc(v42);