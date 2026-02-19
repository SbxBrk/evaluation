
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        this[16];
FuzzerInjectionPoint(4);
        [0.9987684019330763,this,a6];
FuzzerInjectionPoint(5);
        [a6,a5];
FuzzerInjectionPoint(6);
        const v10 = [a6];
FuzzerInjectionPoint(7);
        try { v10.with(this, this); } catch (e) {}
FuzzerInjectionPoint(8);
    }

    p(a13) {
FuzzerInjectionPoint(10);
        return this;
FuzzerInjectionPoint(11);
    }

    static 5 = 0.9987684019330763;

    static g = "asyncIterator";

    16;

}
FuzzerInjectionPoint(16);
try { new C3(0.9987684019330763, "asyncIterator"); } catch (e) {}
FuzzerInjectionPoint(17);
const v18 = new C3("asyncIterator", 0.9987684019330763);
FuzzerInjectionPoint(18);
const v19 = new C3(4.0, 4.0);
FuzzerInjectionPoint(19);
const v20 = new C3(v19, 4.0);
FuzzerInjectionPoint(20);
function f21(a22, a23) {
FuzzerInjectionPoint(21);
    a22[16] = a22;
FuzzerInjectionPoint(22);
    const v31 = {

        a: a23,

        f: a22,

        set e(a25) {
FuzzerInjectionPoint(26);
            let v26 = 0;
FuzzerInjectionPoint(27);
            while (v26 < 4) {
FuzzerInjectionPoint(28);
                a25?.h;
FuzzerInjectionPoint(29);
                v26++;
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
        },

        h: 4.0,

        [a22]: v19,

    };
FuzzerInjectionPoint(35);
    return v31;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v32 = f21(v18);
FuzzerInjectionPoint(38);
const v33 = f21(v19);
FuzzerInjectionPoint(39);
f21(v18);
FuzzerInjectionPoint(40);
class C35 {

    [0.9987684019330763];

    constructor(a37, a38) {
FuzzerInjectionPoint(43);
        try { this.e(a37); } catch (e) {}
FuzzerInjectionPoint(44);
        const v43 = f21(this, v32);
FuzzerInjectionPoint(45);
        v43.f = v43;
FuzzerInjectionPoint(46);
        %PrepareFunctionForOptimization(f21);
FuzzerInjectionPoint(47);
        f21(this);
FuzzerInjectionPoint(48);
        f21(this).f;
FuzzerInjectionPoint(49);
        %OptimizeFunctionOnNextCall(f21);
FuzzerInjectionPoint(50);
        f21(this);
FuzzerInjectionPoint(51);
    }

    e = f21;

    #a = 0.9987684019330763;

}
FuzzerInjectionPoint(55);
try { C35.propertyIsEnumerable(v33); } catch (e) {}
FuzzerInjectionPoint(56);
const v49 = new C35(v20);
FuzzerInjectionPoint(57);
v49[16] = v49;
FuzzerInjectionPoint(58);
const v50 = new C35();
FuzzerInjectionPoint(59);
v50[16];
FuzzerInjectionPoint(60);
new C35();
FuzzerInjectionPoint(61);
([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor.fromAsync(Date);