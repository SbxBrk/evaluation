
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        this[16] = this;
FuzzerInjectionPoint(4);
        const v7 = this[16];
FuzzerInjectionPoint(5);
        v7.length = v7;
FuzzerInjectionPoint(6);
        ([0.9987684019330763,this,a6])[2];
FuzzerInjectionPoint(7);
        [a6,a5];
FuzzerInjectionPoint(8);
        const v11 = [a6];
FuzzerInjectionPoint(9);
        try { v11.with(this, this); } catch (e) {}
FuzzerInjectionPoint(10);
    }

    p(a14) {
FuzzerInjectionPoint(12);
        return this;
FuzzerInjectionPoint(13);
    }

    static 5 = 0.9987684019330763;

    static g = "asyncIterator";

    16;

}
FuzzerInjectionPoint(18);
let v18;
FuzzerInjectionPoint(19);
try { v18 = new C3(0.9987684019330763, "asyncIterator"); } catch (e) {}
FuzzerInjectionPoint(20);
v18[16];
FuzzerInjectionPoint(21);
const v20 = new C3("asyncIterator", 0.9987684019330763);
FuzzerInjectionPoint(22);
const v21 = new C3(4.0, 4.0);
FuzzerInjectionPoint(23);
v21[16] = v21;
FuzzerInjectionPoint(24);
const v22 = new C3(v21, 4.0);
FuzzerInjectionPoint(25);
const v23 = v22?.__lookupSetter__;
FuzzerInjectionPoint(26);
try { new v23(v22); } catch (e) {}
FuzzerInjectionPoint(27);
function f25(a26, a27) {
FuzzerInjectionPoint(28);
    a27[16] = a27;
FuzzerInjectionPoint(29);
    a26[16] = a26;
FuzzerInjectionPoint(30);
    const v35 = {

        a: a27,

        f: a26,

        set e(a29) {
FuzzerInjectionPoint(34);
            let v30 = 0;
FuzzerInjectionPoint(35);
            while (v30 < 4) {
FuzzerInjectionPoint(36);
                a29?.h;
FuzzerInjectionPoint(37);
                v30++;
FuzzerInjectionPoint(38);
            }
FuzzerInjectionPoint(39);
        },

        h: 4.0,

        [a26]: v21,

    };
FuzzerInjectionPoint(43);
    v35.h = v35;
FuzzerInjectionPoint(44);
    return v35;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
const v36 = f25(v20, v22);
FuzzerInjectionPoint(47);
const v37 = f25(v21, C3);
FuzzerInjectionPoint(48);
f25(v20, v22);
FuzzerInjectionPoint(49);
class C39 {

    [0.9987684019330763];

    constructor(a41, a42) {
FuzzerInjectionPoint(52);
        try { this.e(a41, this); } catch (e) {}
FuzzerInjectionPoint(53);
        const v44 = a42?.a;
FuzzerInjectionPoint(54);
        try { new v44(v22, v21); } catch (e) {}
FuzzerInjectionPoint(55);
        try { this.e(a41, this); } catch (e) {}
FuzzerInjectionPoint(56);
        -42643n & -42643n;
FuzzerInjectionPoint(57);
        -3608n <= -3608n;
FuzzerInjectionPoint(58);
        const v52 = f25(this, v36);
FuzzerInjectionPoint(59);
        v52.f = v52;
FuzzerInjectionPoint(60);
        %PrepareFunctionForOptimization(f25);
FuzzerInjectionPoint(61);
        f25(this, v36);
FuzzerInjectionPoint(62);
        const v55 = f25(this, v36).f;
FuzzerInjectionPoint(63);
        v55[16] = v55;
FuzzerInjectionPoint(64);
        %OptimizeFunctionOnNextCall(f25);
FuzzerInjectionPoint(65);
        const v56 = f25(this, v36);
FuzzerInjectionPoint(66);
        v56.h = v56;
FuzzerInjectionPoint(67);
    }

    e = f25;

    #a = 0.9987684019330763;

}
FuzzerInjectionPoint(71);
C39.name = C39;
FuzzerInjectionPoint(72);
let v57;
FuzzerInjectionPoint(73);
try { v57 = C39.propertyIsEnumerable(v37); } catch (e) {}
FuzzerInjectionPoint(74);
!v57;
FuzzerInjectionPoint(75);
const v59 = new C39(v22, v37);
FuzzerInjectionPoint(76);
v59[16] = v59;
FuzzerInjectionPoint(77);
const v60 = new C39(v36, v36);
FuzzerInjectionPoint(78);
v60[16];
FuzzerInjectionPoint(79);
new C39(v20, v60);
FuzzerInjectionPoint(80);
const v65 = ([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor;
FuzzerInjectionPoint(81);
try { new v65(v57); } catch (e) {}
FuzzerInjectionPoint(82);
v65.fromAsync(Date);