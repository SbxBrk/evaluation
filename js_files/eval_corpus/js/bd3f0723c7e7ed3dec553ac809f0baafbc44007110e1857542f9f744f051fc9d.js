
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
let v2 = Infinity;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    a5++;
FuzzerInjectionPoint(5);
    const v15 = {

        valueOf(a8) {
FuzzerInjectionPoint(7);
            %VerifyType(v0);
FuzzerInjectionPoint(8);
            let v9;
FuzzerInjectionPoint(9);
            try { v9 = a8(a5, a5, v2, a8, -520.4720784109506); } catch (e) {}
FuzzerInjectionPoint(10);
            v0[this] = a5;
FuzzerInjectionPoint(11);
            v9?.[8];
FuzzerInjectionPoint(12);
            return -353980.3709317227;
FuzzerInjectionPoint(13);
        },

        get a() {
FuzzerInjectionPoint(15);
            const v12 = [a5];
FuzzerInjectionPoint(16);
            return [[-353980.3709317227,v0,v2,v12,-353980.3709317227],v12];
FuzzerInjectionPoint(17);
        },

        ...v0,

        4147777986: a5,

    };
FuzzerInjectionPoint(21);
    return v15;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v16 = f4(-520.4720784109506);
FuzzerInjectionPoint(24);
const v17 = f4(-353980.3709317227);
FuzzerInjectionPoint(25);
v17[4147777986] = v17;
FuzzerInjectionPoint(26);
const v18 = f4(v2);
FuzzerInjectionPoint(27);
function f19() {
FuzzerInjectionPoint(28);
    return v2;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
try { f19(); } catch (e) {}
FuzzerInjectionPoint(31);
class C21 {

    valueOf(a23, a24) {
FuzzerInjectionPoint(33);
        [this,this,a23];
FuzzerInjectionPoint(34);
        const v26 = [v18,v0,v2];
FuzzerInjectionPoint(35);
        [v26,a24];
FuzzerInjectionPoint(36);
        -(4 / 4);
FuzzerInjectionPoint(37);
        v2--;
FuzzerInjectionPoint(38);
        return v26;
FuzzerInjectionPoint(39);
    }

    g;

    static [v18] = v16;

    c;

}
FuzzerInjectionPoint(44);
C21.d = C21;
FuzzerInjectionPoint(45);
new C21();
FuzzerInjectionPoint(46);
new C21();
FuzzerInjectionPoint(47);
const v36 = new C21();
FuzzerInjectionPoint(48);
const v37 = v36?.constructor;
FuzzerInjectionPoint(49);
try { new v37(); } catch (e) {}
FuzzerInjectionPoint(50);
try {
FuzzerInjectionPoint(51);
    f19();
FuzzerInjectionPoint(52);
} catch(e40) {
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
gc();
FuzzerInjectionPoint(55);
[-9223372036854775808,19011];
FuzzerInjectionPoint(56);
const v44 = [-1,-9223372036854775808,-64993];
FuzzerInjectionPoint(57);
try { v44.toReversed(); } catch (e) {}
FuzzerInjectionPoint(58);
[22786,47082,628668877,-4096,-1626751508,8,65536,64,1];
FuzzerInjectionPoint(59);
const v49 = new BigInt64Array(128);
FuzzerInjectionPoint(60);
const v50 = v49[7];
FuzzerInjectionPoint(61);
v50 & v50;