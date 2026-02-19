
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = -(-2);
FuzzerInjectionPoint(3);
    v3++;
FuzzerInjectionPoint(4);
    function f7() {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f7?.__lookupSetter__;
FuzzerInjectionPoint(7);
    [-10];
FuzzerInjectionPoint(8);
    0.9987684019330763 << 0.9987684019330763;
FuzzerInjectionPoint(9);
    class C14 {

        constructor(a16, a17) {
FuzzerInjectionPoint(11);
            this[16] = this;
FuzzerInjectionPoint(12);
            ([0.9987684019330763,this,a17])[2];
FuzzerInjectionPoint(13);
            const v20 = [a17,a16];
FuzzerInjectionPoint(14);
            v20[1] = v20;
FuzzerInjectionPoint(15);
        }

        static g = "asyncIterator";

    }
FuzzerInjectionPoint(18);
    const t17 = 11405;
FuzzerInjectionPoint(19);
    t17[5] = C14;
FuzzerInjectionPoint(20);
    let v21;
FuzzerInjectionPoint(21);
    try { v21 = new C14(0.9987684019330763, "asyncIterator"); } catch (e) {}
FuzzerInjectionPoint(22);
    const v23 = v21[16][16];
FuzzerInjectionPoint(23);
    const v24 = new C14("asyncIterator", 0.9987684019330763);
FuzzerInjectionPoint(24);
    const v25 = new C14(4.0, 4.0);
FuzzerInjectionPoint(25);
    const v26 = new C14(v25, 4.0);
FuzzerInjectionPoint(26);
    const v27 = v26?.__lookupSetter__;
FuzzerInjectionPoint(27);
    try { new v27(f7); } catch (e) {}
FuzzerInjectionPoint(28);
    let v29;
FuzzerInjectionPoint(29);
    try { v29 = new v27(f7); } catch (e) {}
FuzzerInjectionPoint(30);
    let v30;
FuzzerInjectionPoint(31);
    try { v30 = new v27(v26); } catch (e) {}
FuzzerInjectionPoint(32);
    v30 ?? v30;
FuzzerInjectionPoint(33);
    function f32(a33, a34) {
FuzzerInjectionPoint(34);
        a33[16] = a33;
FuzzerInjectionPoint(35);
        const v41 = {

            a: 0.9987684019330763,

            set e(a36) {
FuzzerInjectionPoint(38);
                let v37 = 0;
FuzzerInjectionPoint(39);
                v37 < 4;
FuzzerInjectionPoint(40);
                v37++;
FuzzerInjectionPoint(41);
            },

            h: v29,

        };
FuzzerInjectionPoint(44);
        return v41;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    const v42 = f32(v24, v26);
FuzzerInjectionPoint(47);
    const v43 = v42?.constructor;
FuzzerInjectionPoint(48);
    try { v43.values(v24); } catch (e) {}
FuzzerInjectionPoint(49);
    try { new v43(v27); } catch (e) {}
FuzzerInjectionPoint(50);
    const v46 = f32(v25, C14);
FuzzerInjectionPoint(51);
    f32(v24, v26);
FuzzerInjectionPoint(52);
    class C48 {

        e = f32;

        #a = 0.9987684019330763;

    }
FuzzerInjectionPoint(56);
    let v49;
FuzzerInjectionPoint(57);
    try { v49 = C48.propertyIsEnumerable(v46); } catch (e) {}
FuzzerInjectionPoint(58);
    const v50 = new C48(v26, v46);
FuzzerInjectionPoint(59);
    v50[16] = v23;
FuzzerInjectionPoint(60);
    const v51 = new C48(v42, v42);
FuzzerInjectionPoint(61);
    new C48(v24, v51);
FuzzerInjectionPoint(62);
    const v54 = ([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor;
FuzzerInjectionPoint(63);
    let v55;
FuzzerInjectionPoint(64);
    try { v55 = new v54(v49); } catch (e) {}
FuzzerInjectionPoint(65);
    try { v55.flat(); } catch (e) {}
FuzzerInjectionPoint(66);
    const v57 = {};
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
f0();
FuzzerInjectionPoint(69);
f0();