
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v12 = {

        get f() {
FuzzerInjectionPoint(5);
            let v6 = -10n;
FuzzerInjectionPoint(6);
            v6--;
FuzzerInjectionPoint(7);
            [-536870912,536870888,8,-63525];
FuzzerInjectionPoint(8);
            const v10 = [-65535,16,58871,-128];
FuzzerInjectionPoint(9);
            [28898,25374,-6,512,9007199254740992];
FuzzerInjectionPoint(10);
            return v10;
FuzzerInjectionPoint(11);
        },

        d: a4,

        h: v1,

        ...a3,

        __proto__: Date,

    };
FuzzerInjectionPoint(17);
    return v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2.arguments;
FuzzerInjectionPoint(20);
const v14 = f2(f2, v1);
FuzzerInjectionPoint(21);
v14.b = v14;
FuzzerInjectionPoint(22);
const v15 = f2(f2, v14);
FuzzerInjectionPoint(23);
const v16 = f2(v15, f2);
FuzzerInjectionPoint(24);
v16.b = v16;
FuzzerInjectionPoint(25);
const v18 = new Date();
FuzzerInjectionPoint(26);
try { v18.setUTCSeconds(Date, v15); } catch (e) {}
FuzzerInjectionPoint(27);
/\c_r[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]+/mdsy;
FuzzerInjectionPoint(28);
/WdR\P{Any}/vsy;
FuzzerInjectionPoint(29);
8 | 8;
FuzzerInjectionPoint(30);
new Int8Array(8);
FuzzerInjectionPoint(31);
new Int8Array(87);
FuzzerInjectionPoint(32);
new Uint8ClampedArray();
FuzzerInjectionPoint(33);
function f33() {
FuzzerInjectionPoint(34);
    const v34 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(35);
    for (let v35 = 0; v35 < 5; v35++) {
FuzzerInjectionPoint(36);
        function f36(a37, a38, a39) {
FuzzerInjectionPoint(37);
            return f36;
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
        Int32Array > f36;
FuzzerInjectionPoint(40);
        901183.0124282748 & v35;
FuzzerInjectionPoint(41);
        const v43 = v34[v35];
FuzzerInjectionPoint(42);
        v43 >> v43;
FuzzerInjectionPoint(43);
        const v45 = v34 != v43;
FuzzerInjectionPoint(44);
        const v46 = v45 || v45;
FuzzerInjectionPoint(45);
        v46 && v46;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    return f33;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
try { new f33(); } catch (e) {}
FuzzerInjectionPoint(50);
f33();
FuzzerInjectionPoint(51);
f33();